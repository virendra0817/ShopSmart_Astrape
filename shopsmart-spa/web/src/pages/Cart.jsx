import React, { useEffect, useState } from 'react'
import { api } from '../api'

export default function Cart() {
  const [items, setItems] = useState([])
  const [catalog, setCatalog] = useState([])
  const [authed, setAuthed] = useState(false)

  const refresh = async () => {
    const token = localStorage.getItem('token')
    const { data: all } = await api.get('/items')
    setCatalog(all)
    if (token) {
      setAuthed(true)
      try {
        const { data } = await api.get('/cart')
        setItems(data.items || [])
        // Sync to local as well for "persist after logout"
        localStorage.setItem('cart', JSON.stringify(data.items || []))
      } catch {
        setItems(JSON.parse(localStorage.getItem('cart') || '[]'))
      }
    } else {
      setAuthed(false)
      setItems(JSON.parse(localStorage.getItem('cart') || '[]'))
    }
  }

  useEffect(() => { refresh() }, [])

  const addOne = async (itemId) => {
    if (authed) await api.post('/cart/add', { itemId, qty: 1 })
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const f = cart.find(i => i.itemId === itemId)
    if (f) f.qty += 1; else cart.push({ itemId, qty: 1 })
    localStorage.setItem('cart', JSON.stringify(cart))
    await refresh()
  }

  const removeItem = async (itemId) => {
    if (authed) await api.post('/cart/remove', { itemId })
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const next = cart.filter(i => i.itemId !== itemId)
    localStorage.setItem('cart', JSON.stringify(next))
    await refresh()
  }

  const total = items.reduce((sum, it) => {
    const prod = catalog.find(p => p.id === it.itemId)
    return sum + (prod ? prod.price * it.qty : 0)
  }, 0)

  return (
    <div className="grid gap-4">
      <div className="bg-white rounded-2xl shadow p-4">
        <h2 className="text-xl font-semibold mb-2">Your Cart</h2>
        <div className="space-y-3">
          {items.length === 0 && <div className="text-gray-500">Your cart is empty</div>}
          {items.map(it => {
            const prod = catalog.find(p => p.id === it.itemId)
            if (!prod) return null
            return (
              <div key={it.itemId} className="flex items-center justify-between border rounded-xl p-3">
                <div className="flex items-center gap-3">
                  {prod.image && <img src={prod.image} className="w-16 h-16 object-cover rounded-lg" />}
                  <div>
                    <div className="font-medium">{prod.title}</div>
                    <div className="text-sm text-gray-500">Qty: {it.qty}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="font-semibold">₹{(prod.price * it.qty).toFixed(2)}</div>
                  <button onClick={()=>addOne(it.itemId)} className="px-3 py-1 rounded-lg bg-gray-100 hover:bg-gray-200">+1</button>
                  <button onClick={()=>removeItem(it.itemId)} className="px-3 py-1 rounded-lg bg-red-50 text-red-700 hover:bg-red-100">Remove</button>
                </div>
              </div>
            )
          })}
        </div>
        <div className="text-right mt-4 text-lg font-semibold">Total: ₹{total.toFixed(2)}</div>
        {!authed && (
          <div className="text-sm text-gray-600 mt-2">
            Tip: Login to sync your cart to your account. Your cart persists locally even if you log out.
          </div>
        )}
      </div>
    </div>
  )
}
