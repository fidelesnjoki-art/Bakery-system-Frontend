import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCartStore = create(persist((set, get) => ({
  cart: [],
  addToCart: (product) => {
    const existing = get().cart.find(item => item.id === product.id)
    const price = parseFloat(product.price)
    if (existing) {
      set({ cart: get().cart.map(item =>
        item.id === product.id ? {...item, qty: item.qty + 1} : item
      )})
    } else {
      set({ cart: [...get().cart, {...product, price, qty: 1}] })
    }
  },
  removeFromCart: (id) => set({ cart: get().cart.filter(item => item.id !== id) }),
  updateQty: (id, qty) => set({ cart: get().cart.map(item => 
    item.id === id ? {...item, qty} : item
  )}),
  clearCart: () => set({ cart: [] }),
  getTotal: () => get().cart.reduce((sum, item) => sum + item.price * item.qty, 0)
}), { name: 'bakery-cart' }))