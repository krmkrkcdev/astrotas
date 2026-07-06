import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { seedUsers } from '../data/users.js'
import { products } from '../data/products.js'

const StoreContext = createContext(null)

const read = (key, fallback) => {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }) {
  const [user, setUser] = useState(() => read('at_user', null))
  const [cart, setCart] = useState(() => read('at_cart', [])) // [{id, qty}]
  const [users] = useState(seedUsers)

  useEffect(() => {
    localStorage.setItem('at_user', JSON.stringify(user))
  }, [user])
  useEffect(() => {
    localStorage.setItem('at_cart', JSON.stringify(cart))
  }, [cart])

  // ---- Auth (mock) ----
  const login = (email, password) => {
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )
    if (found) {
      const { password: _pw, ...safe } = found
      setUser(safe)
      return { ok: true, user: safe }
    }
    return { ok: false, error: 'E-posta veya şifre hatalı.' }
  }

  const register = ({ name, email }) => {
    const safe = {
      id: Date.now(),
      name,
      email,
      role: 'user',
      avatar: name.slice(0, 2).toUpperCase(),
      joined: new Date().toISOString().slice(0, 10),
    }
    setUser(safe)
    return { ok: true, user: safe }
  }

  const logout = () => setUser(null)

  // ---- Cart ----
  const addToCart = (id, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === id)
      if (existing) {
        return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i))
      }
      return [...prev, { id, qty }]
    })
  }
  const updateQty = (id, qty) =>
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i))
        .filter((i) => i.qty > 0)
    )
  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.id !== id))
  const clearCart = () => setCart([])

  const cartDetailed = useMemo(
    () =>
      cart
        .map((i) => {
          const product = products.find((p) => p.id === i.id)
          return product ? { ...product, qty: i.qty } : null
        })
        .filter(Boolean),
    [cart]
  )
  const cartCount = cart.reduce((s, i) => s + i.qty, 0)
  const cartTotal = cartDetailed.reduce((s, i) => s + i.price * i.qty, 0)

  const value = {
    user,
    login,
    register,
    logout,
    isAdmin: user?.role === 'admin',
    cart,
    cartDetailed,
    cartCount,
    cartTotal,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
