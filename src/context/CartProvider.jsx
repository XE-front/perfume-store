import { useEffect, useState } from 'react'
import { CartContext } from './cart'
import { MAX_QTY } from './limits'
import { getProduct } from '../data/products'

const KEY = 'aurel-moss-cart'

// Saved data can be stale or hand-edited, so drop anything that no longer matches the catalog.
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    if (!Array.isArray(saved)) return []
    return saved.filter(
      (i) => getProduct(i?.id)?.prices[i.size] && Number.isInteger(i.qty) && i.qty > 0 && i.qty <= MAX_QTY,
    )
  } catch {
    return []
  }
}

export default function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items))
    } catch {
      // Storage can be unavailable; the cart still works for this visit.
    }
  }, [items])

  const same = (item, id, size) => item.id === id && item.size === size

  const addItem = (id, size) =>
    setItems((list) =>
      list.some((i) => same(i, id, size))
        ? list.map((i) => (same(i, id, size) ? { ...i, qty: Math.min(i.qty + 1, MAX_QTY) } : i))
        : [...list, { id, size, qty: 1 }],
    )

  const setQty = (id, size, qty) =>
    setItems((list) =>
      list.map((i) => (same(i, id, size) ? { ...i, qty: Math.max(1, Math.min(qty, MAX_QTY)) } : i)),
    )

  const removeItem = (id, size) => setItems((list) => list.filter((i) => !same(i, id, size)))
  const clear = () => setItems([])

  const count = items.reduce((sum, i) => sum + i.qty, 0)
  const total = items.reduce((sum, i) => sum + getProduct(i.id).prices[i.size] * i.qty, 0)

  return (
    <CartContext value={{ items, count, total, addItem, setQty, removeItem, clear }}>
      {children}
    </CartContext>
  )
}
