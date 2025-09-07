import { Router } from 'express';
import { db } from '../db.js';
import { requireAuth } from '../middleware/auth.js';
import { nanoid } from 'nanoid';

export const itemsRouter = Router();

// list with filters
itemsRouter.get('/', (req,res)=>{
  const { q, category, minPrice, maxPrice } = req.query;
  let items = db.items.all();
  if (q) {
    const ql = String(q).toLowerCase();
    items = items.filter(it => it.title.toLowerCase().includes(ql) || it.description.toLowerCase().includes(ql));
  }
  if (category) {
    items = items.filter(it => String(it.category).toLowerCase() === String(category).toLowerCase());
  }
  if (minPrice) {
    items = items.filter(it => Number(it.price) >= Number(minPrice));
  }
  if (maxPrice) {
    items = items.filter(it => Number(it.price) <= Number(maxPrice));
  }
  res.json(items);
});

// create
itemsRouter.post('/', requireAuth, (req,res)=>{
  const { title, price, category, image, description } = req.body;
  if (!title || price == null) return res.status(400).json({ error: 'Missing fields' });
  const items = db.items.all();
  const item = { id: nanoid(), title, price: Number(price), category: category || 'general', image: image || '', description: description || '' };
  items.push(item);
  db.items.save(items);
  res.status(201).json(item);
});

// update
itemsRouter.put('/:id', requireAuth, (req,res)=>{
  const { id } = req.params;
  const items = db.items.all();
  const idx = items.findIndex(it => it.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const patch = req.body;
  items[idx] = { ...items[idx], ...patch, id };
  db.items.save(items);
  res.json(items[idx]);
});

// delete
itemsRouter.delete('/:id', requireAuth, (req,res)=>{
  const { id } = req.params;
  const items = db.items.all();
  const idx = items.findIndex(it => it.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const [removed] = items.splice(idx,1);
  db.items.save(items);
  res.json(removed);
});
