import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/api'

export default function AddProduct() {
  const [form, setForm] = useState({ name: '', price: '', stock: '', description: '' })
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post('products/', form) // token auto-attached by api.js
      navigate('/products')
    } catch (err) {
      alert('Only managers can add products')
    }
  }

  return (
    <div className="max-w-lg mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Add New Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input placeholder="Name" onChange={e=>setForm({...form, name:e.target.value})} className="w-full border p-2 rounded"/>
        <input type="number" placeholder="Price" onChange={e=>setForm({...form, price:e.target.value})} className="w-full border p-2 rounded"/>
        <input type="number" placeholder="Stock" onChange={e=>setForm({...form, stock:e.target.value})} className="w-full border p-2 rounded"/>
        <textarea placeholder="Description" onChange={e=>setForm({...form, description:e.target.value})} className="w-full border p-2 rounded"/>
        <button className="w-full bg-orange-500 text-white p-2 rounded">Save Product</button>
      </form>
    </div>
  )
}