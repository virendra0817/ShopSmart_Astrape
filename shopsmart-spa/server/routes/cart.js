import { Router } from 'express';
import { db } from '../db.js';
import { requireAuth } from '../middleware/auth.js';

export const cartRouter = Router();

const getUserCart = (userId) => {
  const carts = db.carts.all();
  let cart = carts.find(c => c.userId === userId);
  if (!cart) {
    cart = { userId, items: [] };
    carts.push(cart);
    db.carts.save(carts);
  }
  return cart;
};

cartRouter.use(requireAuth);

cartRouter.get('/', (req,res)=>{
  const cart = getUserCart(req.user.id);
  res.json(cart);
});

cartRouter.post('/add', (req,res)=>{
  const { itemId, qty } = req.body;
  if (!itemId || !qty) return res.status(400).json({ error: 'Missing itemId/qty' });
  const carts = db.carts.all();
  let cart = carts.find(c => c.userId === req.user.id);
  if (!cart) {
    cart = { userId: req.user.id, items: [] };
    carts.push(cart);
  }
  const existing = cart.items.find(i => i.itemId === itemId);
  if (existing) existing.qty += Number(qty);
  else cart.items.push({ itemId, qty: Number(qty) });
  db.carts.save(carts);
  res.json(cart);
});

cartRouter.post('/remove', (req,res)=>{
  const { itemId } = req.body;
  const carts = db.carts.all();
  let cart = carts.find(c => c.userId === req.user.id);
  if (!cart) return res.json({ userId: req.user.id, items: [] });
  cart.items = cart.items.filter(i => i.itemId !== itemId);
  db.carts.save(carts);
  res.json(cart);
});

// merge local cart into server cart
cartRouter.post('/merge', (req,res)=>{
  const { items } = req.body; // [{itemId, qty}]
  const carts = db.carts.all();
  let cart = carts.find(c => c.userId === req.user.id);
  if (!cart) {
    cart = { userId: req.user.id, items: [] };
    carts.push(cart);
  }
  for (const li of (items || [])) {
    const existing = cart.items.find(i => i.itemId === li.itemId);
    if (existing) existing.qty += Number(li.qty || 0);
    else cart.items.push({ itemId: li.itemId, qty: Number(li.qty || 0) });
  }
  db.carts.save(carts);
  res.json(cart);
});
