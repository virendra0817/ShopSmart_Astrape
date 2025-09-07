import React, { useState } from 'react'
import { useNavigate, useOutletContext } from 'react-router-dom'
import { api, setAuthToken } from '../api'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { setUser } = useOutletContext()

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const { data } = await api.post('/auth/login', { email, password })
      localStorage.setItem('token', data.token)
      setAuthToken(data.token)
      setUser(data.user)
      // merge local cart with server
      const localCart = JSON.parse(localStorage.getItem('cart') || '[]')
      if (localCart.length) {
        await api.post('/cart/merge', { items: localCart })
      }
      navigate('/shop')
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed')
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow p-6">
      <h1 className="text-2xl font-semibold mb-4">Welcome back</h1>
      {error && <div className="bg-red-50 text-red-700 p-2 rounded mb-3 text-sm">{error}</div>}
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="w-full border rounded-lg px-3 py-2" type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="w-full border rounded-lg px-3 py-2" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="w-full bg-blue-600 text-white rounded-lg py-2 hover:bg-blue-700">Log in</button>
      </form>
    </div>
  )
}
