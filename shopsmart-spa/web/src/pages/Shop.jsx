import React, { useEffect, useMemo, useState } from 'react'
import { api } from '../api'

export default function Shop() {
  const [items, setItems] = useState([])
  const [q, setQ] = useState('')
  const [category, setCategory] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  const categories = useMemo(() => {
    return Array.from(new Set(items.map(i => i.category)))
  }, [items])

  const fetchItems = async () => {
    const params = {}
    if (q) params.q = q
    if (category) params.category = category
    if (minPrice) params.minPrice = minPrice
    if (maxPrice) params.maxPrice = maxPrice
    const { data } = await api.get('/items', { params })
    setItems(data)
  }

  useEffect(() => { fetchItems() }, [])

  const addLocalCart = (itemId, qty=1) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const found = cart.find(i => i.itemId === itemId)
    if (found) found.qty += qty
    else cart.push({ itemId, qty })
    localStorage.setItem('cart', JSON.stringify(cart))
    alert('Added to cart (persists even when logged out)')
  }

  return (
    <div className="grid gap-6">
      <div className="bg-white p-4 rounded-2xl shadow grid md:grid-cols-5 gap-3 items-end">
        <input className="border rounded-lg px-3 py-2 md:col-span-2" placeholder="Search products" value={q} onChange={e=>setQ(e.target.value)} />
        <select className="border rounded-lg px-3 py-2" value={category} onChange={e=>setCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <input className="border rounded-lg px-3 py-2" type="number" placeholder="Min price" value={minPrice} onChange={e=>setMinPrice(e.target.value)} />
        <input className="border rounded-lg px-3 py-2" type="number" placeholder="Max price" value={maxPrice} onChange={e=>setMaxPrice(e.target.value)} />
        <button onClick={fetchItems} className="md:col-span-5 bg-gray-900 text-white rounded-lg py-2">Apply filters</button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(item => (
          <div key={item.id} className="bg-white rounded-2xl shadow overflow-hidden flex flex-col">
            {item.image && <img src={item.image} alt={item.title} className="w-full h-40 object-cover" />}
            <div className="p-4 flex-1 flex flex-col">
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-sm text-gray-600 flex-1">{item.description}</p>
              <div className="flex items-center justify-between mt-3">
                <span className="font-semibold">₹{Number(item.price).toFixed(2)}</span>
                <button onClick={()=>addLocalCart(item.id,1)} className="px-3 py-1 rounded-lg bg-blue-600 text-white hover:bg-blue-700">Add</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
