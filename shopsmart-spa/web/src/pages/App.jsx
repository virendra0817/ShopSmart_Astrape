import React, { useEffect, useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { setAuthToken } from '../api'
import {jwtDecode} from 'jwt-decode'

export default function App() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      setAuthToken(token)
      try {
        const u = jwtDecode(token)
        setUser({ id: u.id, email: u.email, name: u.name })
      } catch {}
    }
  }, [])

  const logout = () => {
    localStorage.removeItem('token')
    setAuthToken(null)
    setUser(null)
    navigate('/login')
  }

  return (
    <div className="min-h-screen">
      <nav className="bg-white shadow sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="font-bold text-xl">ShopSmart</div>
          <div className="flex gap-4">
            <NavLink to="/shop" className="hover:text-blue-600">Shop</NavLink>
            <NavLink to="/cart" className="hover:text-blue-600">Cart</NavLink>
            {user ? (
              <button onClick={logout} className="px-3 py-1 rounded-lg bg-gray-100 hover:bg-gray-200">
                Logout
              </button>
            ) : (
              <div className="flex gap-2">
                <NavLink to="/login" className="px-3 py-1 rounded-lg bg-gray-100 hover:bg-gray-200">Login</NavLink>
                <NavLink to="/signup" className="px-3 py-1 rounded-lg bg-blue-600 text-white hover:bg-blue-700">Sign up</NavLink>
              </div>
            )}
          </div>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto px-4 py-6">
        <Outlet context={{ user, setUser }} />
      </main>
      <footer className="text-center text-sm text-gray-500 py-6">© {new Date().getFullYear()} ShopSmart</footer>
    </div>
  )
}
