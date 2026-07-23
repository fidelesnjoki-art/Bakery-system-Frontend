import { useEffect, useState, useRef } from 'react'
import { Container, Row, Col, Card, Table, Button, Modal, Form, Alert, Badge, Spinner } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { Plus, Pencil, Trash2, Package, ShoppingBag, ImagePlus } from 'lucide-react'
import { jwtDecode } from 'jwt-decode'
import api from '../api/api'

const EMPTY_FORM = { name: '', price: '', stock: '', quantity: 1, unit: 'PCS', category: '', image_url: '' }

export default function AdminDashboard() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [orders, setOrders] = useState([])
  const [expenses, setExpenses] = useState([])
<<<<<<< HEAD
=======
  const [sales, setSales] = useState([])
>>>>>>> 0e28c4e (Initial commit)
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [showExpenseModal, setShowExpenseModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [expenseForm, setExpenseForm] = useState({ name: '', expense_type: 'other', amount: '', notes: '' })
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const fileRef = useRef()
<<<<<<< HEAD

=======
>>>>>>> 0e28c4e (Initial commit)
  const navigate = useNavigate()

  const load = () => {
    setLoading(true)
<<<<<<< HEAD
    Promise.allSettled([api.get('products/'), api.get('categories/'), api.get('orders/'), api.get('expenses/'), api.get('stats/')])
      .then(([p, c, o, e, s]) => {
=======
    Promise.allSettled([api.get('products/'), api.get('categories/'), api.get('orders/'), api.get('expenses/'), api.get('stats/'), api.get('sales/')])
      .then(([p, c, o, e, s, sl]) => {
>>>>>>> 0e28c4e (Initial commit)
        if (p.status === 'fulfilled') setProducts(p.value.data)
        if (c.status === 'fulfilled') setCategories(c.value.data)
        if (o.status === 'fulfilled') setOrders(o.value.data)
        if (e.status === 'fulfilled') setExpenses(e.value.data)
        if (s.status === 'fulfilled') setStats(s.value.data)
<<<<<<< HEAD
=======
        if (sl.status === 'fulfilled') setSales(sl.value.data)
>>>>>>> 0e28c4e (Initial commit)
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    const token = localStorage.getItem('access')
    if (!token) { navigate('/login'); return }
    try {
      const decoded = jwtDecode(token)
      if (!decoded.is_staff) { navigate('/dashboard'); return }
    } catch { navigate('/login'); return }
    load()
  }, [navigate])

  const handleSaveExpense = async (e) => {
    e.preventDefault()
    try {
      await api.post('expenses/', expenseForm)
      setShowExpenseModal(false)
      setExpenseForm({ name: '', expense_type: 'other', amount: '', notes: '' })
      load()
<<<<<<< HEAD
    } catch (err) {
=======
    } catch {
>>>>>>> 0e28c4e (Initial commit)
      alert('Failed to save expense')
    }
  }

  const handleDeleteExpense = async (id) => {
    if (!window.confirm('Delete this expense?')) return
    await api.delete(`expenses/${id}/`)
    setExpenses(prev => prev.filter(e => e.id !== id))
  }

<<<<<<< HEAD
  const openAdd = () => {
    setEditing(null); setForm(EMPTY_FORM); setImageFile(null); setImagePreview(null); setError(''); setShowModal(true)
  }
=======
  const handleUpdateOrder = async (id, field, value) => {
    try {
      await api.patch(`orders/${id}/`, { [field]: value })
      setOrders(prev => prev.map(o => o.id === id ? { ...o, [field]: value } : o))
    } catch { alert('Failed to update order') }
  }

  const openAdd = () => {
    setEditing(null); setForm(EMPTY_FORM); setImageFile(null); setImagePreview(null); setError(''); setShowModal(true)
  }

>>>>>>> 0e28c4e (Initial commit)
  const openEdit = (p) => {
    setEditing(p)
    setForm({ name: p.name, price: p.price, stock: p.stock, quantity: p.quantity, unit: p.unit, category: p.category || '', image_url: p.image_url || '' })
    setImageFile(null)
    setImagePreview(p.image_url || (p.image ? `http://localhost:8001${p.image}` : null))
    setError('')
    setShowModal(true)
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      const data = new FormData()
      Object.entries(form).forEach(([k, v]) => { if (v !== '') data.append(k, v) })
      if (imageFile) data.append('image', imageFile)
<<<<<<< HEAD

=======
>>>>>>> 0e28c4e (Initial commit)
      if (editing) {
        await api.patch(`products/${editing.id}/`, data, { headers: { 'Content-Type': 'multipart/form-data' } })
      } else {
        await api.post('products/', data, { headers: { 'Content-Type': 'multipart/form-data' } })
      }
      setShowModal(false)
      load()
    } catch (err) {
      setError(err.response?.data ? JSON.stringify(err.response.data) : 'Failed to save product')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return
    try {
      await api.delete(`products/${id}/`)
      setProducts(prev => prev.filter(p => p.id !== id))
    } catch { alert('Failed to delete product') }
  }

  const brown = '#6b3a2a'
  const accent = '#e8956d'

  if (loading) return <Container className="mt-5 text-center"><Spinner animation="border" style={{ color: brown }} /></Container>

  return (
    <Container className="py-5">
      <h2 className="fw-bold mb-4" style={{ color: '#3d2314' }}>Admin Dashboard</h2>

      <Row className="g-3 mb-4">
        {[
<<<<<<< HEAD
          { label: 'Total Products', value: products.length, color: brown },
          {  label: 'Orders This Month', value: stats?.total_orders ?? orders.length, color: '#2d7a4f' },
          { label: 'Out of Stock', value: products.filter(p => p.stock === 0).length, color: '#c0392b' },
          { label: 'Sales This Month', value: `KES ${parseFloat(stats?.total_sales || 0).toFixed(2)}`, color: brown },
          { label: 'Expenses This Month', value: `KES ${parseFloat(stats?.total_expenses || 0).toFixed(2)}`, color: '#c0392b' },
          { label: 'Profit This Month', value: `KES ${parseFloat(stats?.profit || 0).toFixed(2)}`, color: stats?.profit >= 0 ? '#2d7a4f' : '#c0392b' },
=======
          {  label: 'Total Products', value: products.length, color: brown },
          {  label: 'Orders This Month', value: stats?.total_orders ?? orders.length, color: '#2d7a4f' },
          {  label: 'Out of Stock', value: products.filter(p => p.stock === 0).length, color: '#c0392b' },
          {  label: 'Sales This Month', value: `KES ${parseFloat(stats?.total_sales || 0).toFixed(2)}`, color: brown },
          {  label: 'Expenses This Month', value: `KES ${parseFloat(stats?.total_expenses || 0).toFixed(2)}`, color: '#c0392b' },
          {  label: 'Profit This Month', value: `KES ${parseFloat(stats?.profit || 0).toFixed(2)}`, color: stats?.profit >= 0 ? '#2d7a4f' : '#c0392b' },
>>>>>>> 0e28c4e (Initial commit)
        ].map((s, i) => (
          <Col md={4} key={i}>
            <Card className="border-0 shadow-sm">
              <Card.Body className="d-flex align-items-center gap-3">
                <div className="rounded p-3" style={{ backgroundColor: s.color + '18' }}>
                  <span style={{ color: s.color }}>{s.icon}</span>
                </div>
                <div>
                  <div className="text-muted small">{s.label}</div>
                  <div className="fw-bold fs-5" style={{ color: '#3d2314' }}>{s.value}</div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Card className="border-0 shadow-sm mb-4">
        <Card.Header className="bg-white fw-bold border-bottom d-flex justify-content-between align-items-center"
          style={{ color: '#3d2314' }}>
          <span>Products</span>
          <Button size="sm" onClick={openAdd} style={{ backgroundColor: brown, border: 'none', color: '#fff' }}>
            <Plus size={16} className="me-1" />Add Product
          </Button>
        </Card.Header>
        <Card.Body className="p-0">
          <Table hover responsive className="mb-0">
            <thead className="table-light">
              <tr>
                <th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Unit</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr><td colSpan="7" className="text-center py-4 text-muted">No products yet.</td></tr>
              ) : products.map(p => (
                <tr key={p.id}>
                  <td>
                    {p.image_url || p.image ? (
                      <img src={p.image_url || `http://localhost:8001${p.image}`} alt={p.name}
                        style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 6 }} />
                    ) : (
                      <div style={{ width: 48, height: 48, background: '#fdf0e8', borderRadius: 6 }} />
                    )}
                  </td>
                  <td className="fw-semibold align-middle" style={{ color: '#3d2314' }}>{p.name}</td>
                  <td className="align-middle">{categories.find(c => c.id === p.category)?.name || '—'}</td>
                  <td className="align-middle">KES {p.price}</td>
                  <td className="align-middle">
                    <Badge bg={p.stock > 0 ? 'success' : 'danger'}>{p.stock}</Badge>
                  </td>
                  <td className="align-middle">{p.unit}</td>
                  <td className="align-middle">
                    <Button size="sm" className="me-2" onClick={() => openEdit(p)}
                      style={{ backgroundColor: 'transparent', borderColor: accent, color: accent }}>
                      <Pencil size={14} />
                    </Button>
                    <Button size="sm" variant="outline-danger" onClick={() => handleDelete(p.id)}>
                      <Trash2 size={14} />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Card className="border-0 shadow-sm mb-4">
<<<<<<< HEAD
=======
        <Card.Header className="bg-white fw-bold border-bottom" style={{ color: '#3d2314' }}>Sales</Card.Header>
        <Card.Body className="p-0">
          <Table hover responsive className="mb-0">
            <thead className="table-light">
              <tr><th>Product</th><th>Qty Sold</th><th>Total</th><th>Payment</th><th>Date</th></tr>
            </thead>
            <tbody>
              {sales.length === 0 ? (
                <tr><td colSpan="5" className="text-center py-4 text-muted">No sales yet.</td></tr>
              ) : sales.map(s => (
                <tr key={s.id}>
                  <td className="fw-semibold">{s.product_name}</td>
                  <td>{s.quantity_sold} {s.unit}</td>
                  <td>KES {s.total_price}</td>
                  <td><Badge style={{ backgroundColor: '#e8956d', color: '#fff' }}>{s.payment_method}</Badge></td>
                  <td>{new Date(s.sold_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Card className="border-0 shadow-sm mb-4">
>>>>>>> 0e28c4e (Initial commit)
        <Card.Header className="bg-white fw-bold border-bottom" style={{ color: '#3d2314' }}>All Orders</Card.Header>
        <Card.Body className="p-0">
          <Table hover responsive className="mb-0">
            <thead className="table-light">
<<<<<<< HEAD
              <tr><th>Order #</th><th>Customer</th><th>Phone</th><th>Total</th><th>Status</th><th>Date</th></tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr><td colSpan="6" className="text-center py-4 text-muted">No orders yet.</td></tr>
=======
              <tr><th>Order #</th><th>Customer</th><th>Phone</th><th>Total</th><th>Status</th><th>Payment</th><th>Date</th></tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr><td colSpan="7" className="text-center py-4 text-muted">No orders yet.</td></tr>
>>>>>>> 0e28c4e (Initial commit)
              ) : orders.map(o => (
                <tr key={o.id}>
                  <td className="fw-semibold">#{o.id}</td>
                  <td>{o.customer_name}</td>
                  <td>{o.customer_phone || '—'}</td>
                  <td>KES {o.total_amount}</td>
                  <td>
<<<<<<< HEAD
                    <Badge bg={o.status === 'Delivered' ? 'success' : o.status === 'Pending' ? 'warning' : 'danger'}
                      text={o.status === 'Pending' ? 'dark' : undefined}>{o.status}</Badge>
=======
                    <Form.Select size="sm" value={o.status}
                      onChange={e => handleUpdateOrder(o.id, 'status', e.target.value)}
                      style={{ borderColor: '#e8d5c4', minWidth: 110,
                        color: o.status === 'Delivered' ? '#2d7a4f' : o.status === 'Cancelled' ? '#c0392b' : '#856404' }}>
                      <option value="Pending">Pending</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </Form.Select>
                  </td>
                  <td>
                    <Form.Select size="sm" value={o.payment_method || 'CASH'}
                      onChange={e => handleUpdateOrder(o.id, 'payment_method', e.target.value)}
                      style={{ borderColor: '#e8d5c4', minWidth: 90 }}>
                      <option value="CASH">Cash</option>
                      <option value="MPESA">Mpesa</option>
                    </Form.Select>
>>>>>>> 0e28c4e (Initial commit)
                  </td>
                  <td>{new Date(o.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Card className="border-0 shadow-sm mb-4">
        <Card.Header className="bg-white fw-bold border-bottom d-flex justify-content-between align-items-center" style={{ color: '#3d2314' }}>
          <span>Expenses</span>
          <Button size="sm" onClick={() => setShowExpenseModal(true)} style={{ backgroundColor: brown, border: 'none', color: '#fff' }}>
            <Plus size={16} className="me-1" />Add Expense
          </Button>
        </Card.Header>
        <Card.Body className="p-0">
          <Table hover responsive className="mb-0">
            <thead className="table-light">
              <tr><th>Name</th><th>Type</th><th>Amount</th><th>Date</th><th>Notes</th><th></th></tr>
            </thead>
            <tbody>
              {expenses.length === 0 ? (
                <tr><td colSpan="6" className="text-center py-4 text-muted">No expenses recorded.</td></tr>
              ) : expenses.map(e => (
                <tr key={e.id}>
                  <td className="fw-semibold">{e.name}</td>
                  <td>{e.expense_type}</td>
                  <td>KES {e.amount}</td>
                  <td>{e.date}</td>
                  <td className="text-muted small">{e.notes || '—'}</td>
                  <td>
                    <Button size="sm" variant="outline-danger" onClick={() => handleDeleteExpense(e.id)}>
                      <Trash2 size={14} />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

<<<<<<< HEAD
    
=======
>>>>>>> 0e28c4e (Initial commit)
      <Modal show={showExpenseModal} onHide={() => setShowExpenseModal(false)} centered>
        <Modal.Header closeButton className="border-0">
          <Modal.Title className="fw-bold" style={{ color: '#3d2314' }}>Add Expense</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSaveExpense}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
<<<<<<< HEAD
              <Form.Control value={expenseForm.name} 
=======
              <Form.Control value={expenseForm.name} placeholder="e.g. KPLC Bill"
>>>>>>> 0e28c4e (Initial commit)
                onChange={e => setExpenseForm({ ...expenseForm, name: e.target.value })} required
                style={{ borderColor: '#e8d5c4' }} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Type</Form.Label>
              <Form.Select value={expenseForm.expense_type}
                onChange={e => setExpenseForm({ ...expenseForm, expense_type: e.target.value })}
                style={{ borderColor: '#e8d5c4' }}>
                {[['rent','Rent'],['salary','Salaries/Wages'],['utilities','Utilities'],['gas','Gas'],['transport','Transport'],['ingredients','Ingredients'],['other','Other']]
                  .map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Amount (KES)</Form.Label>
              <Form.Control type="number" min="0" step="0.01" value={expenseForm.amount}
                onChange={e => setExpenseForm({ ...expenseForm, amount: e.target.value })} required
                style={{ borderColor: '#e8d5c4' }} />
            </Form.Group>
            <Form.Group>
              <Form.Label>Notes</Form.Label>
              <Form.Control as="textarea" rows={2} value={expenseForm.notes}
                onChange={e => setExpenseForm({ ...expenseForm, notes: e.target.value })}
                style={{ borderColor: '#e8d5c4' }} />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer className="border-0">
            <Button variant="outline-secondary" onClick={() => setShowExpenseModal(false)}>Cancel</Button>
            <Button type="submit" style={{ backgroundColor: brown, border: 'none', color: '#fff' }}>Save Expense</Button>
          </Modal.Footer>
        </Form>
      </Modal>
<<<<<<< HEAD
=======

>>>>>>> 0e28c4e (Initial commit)
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton className="border-0">
          <Modal.Title className="fw-bold" style={{ color: '#3d2314' }}>
            {editing ? 'Edit Product' : 'Add Product'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSave}>
          <Modal.Body>
            {error && <Alert variant="danger" className="small">{error}</Alert>}
<<<<<<< HEAD

=======
>>>>>>> 0e28c4e (Initial commit)
            <div className="mb-3">
              <Form.Label>Product Image</Form.Label>
              <Form.Control type="url" placeholder="Paste image URL (e.g. from Unsplash)" value={form.image_url}
                onChange={e => { setForm({ ...form, image_url: e.target.value }); setImagePreview(e.target.value || null); setImageFile(null) }}
                style={{ borderColor: '#e8d5c4', marginBottom: 8 }} />
              <div className="text-center text-muted small mb-2">— or upload a file —</div>
              <div onClick={() => fileRef.current.click()} style={{ cursor: 'pointer' }}>
                {imagePreview ? (
                  <img src={imagePreview} alt="preview"
                    style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 8, border: `2px dashed ${brown}` }} />
                ) : (
                  <div style={{ height: 100, border: `2px dashed ${brown}`, borderRadius: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: brown, backgroundColor: '#fdf6f0' }}>
                    <ImagePlus size={28} className="mb-1" />
                    <small>Click to upload image file</small>
                  </div>
                )}
              </div>
              <input ref={fileRef} type="file" accept="image/*" className="d-none" onChange={handleImageChange} />
              {imagePreview && (
                <Button variant="link" size="sm" className="mt-1 text-danger p-0"
                  onClick={() => { setImageFile(null); setImagePreview(null); setForm(f => ({ ...f, image_url: '' })) }}>
                  Remove image
                </Button>
              )}
            </div>
<<<<<<< HEAD

=======
>>>>>>> 0e28c4e (Initial commit)
            <Form.Group className="mb-3">
              <Form.Label>Product Name</Form.Label>
              <Form.Control value={form.name} placeholder="e.g. Brown Bread"
                onChange={e => setForm({ ...form, name: e.target.value })} required
                style={{ borderColor: '#e8d5c4' }} />
            </Form.Group>
            <Row className="g-3 mb-3">
              <Col>
                <Form.Label>Price (KES)</Form.Label>
                <Form.Control type="number" step="0.01" min="0" value={form.price} placeholder="0.00"
                  onChange={e => setForm({ ...form, price: e.target.value })} required
                  style={{ borderColor: '#e8d5c4' }} />
              </Col>
              <Col>
                <Form.Label>Stock</Form.Label>
                <Form.Control type="number" min="0" value={form.stock} placeholder="0"
                  onChange={e => setForm({ ...form, stock: e.target.value })} required
                  style={{ borderColor: '#e8d5c4' }} />
              </Col>
            </Row>
            <Row className="g-3">
              <Col>
                <Form.Label>Unit</Form.Label>
                <Form.Select value={form.unit} onChange={e => setForm({ ...form, unit: e.target.value })}
                  style={{ borderColor: '#e8d5c4' }}>
                  {['KG', 'G', 'L', 'PCS', 'BAG'].map(u => <option key={u} value={u}>{u}</option>)}
                </Form.Select>
              </Col>
              <Col>
                <Form.Label>Category</Form.Label>
                <Form.Select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                  style={{ borderColor: '#e8d5c4' }}>
                  <option value="">— Select —</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </Form.Select>
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer className="border-0">
            <Button variant="outline-secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button type="submit" disabled={saving}
              style={{ backgroundColor: brown, border: 'none', color: '#fff' }}>
              {saving ? 'Saving...' : editing ? 'Save Changes' : 'Add Product'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  )
}
