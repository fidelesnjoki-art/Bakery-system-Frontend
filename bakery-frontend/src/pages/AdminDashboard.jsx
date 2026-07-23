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
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const fileRef = useRef()

  const navigate = useNavigate()

  const load = () => {
    Promise.all([api.get('products/'), api.get('categories/'), api.get('orders/')])
      .then(([p, c, o]) => { setProducts(p.data); setCategories(c.data); setOrders(o.data) })
      .catch(() => {})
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

  const openAdd = () => {
    setEditing(null); setForm(EMPTY_FORM); setImageFile(null); setImagePreview(null); setError(''); setShowModal(true)
  }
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

      {/* Stats */}
      <Row className="g-3 mb-4">
        {[
          { icon: <Package size={24} />, label: 'Total Products', value: products.length, color: brown },
          { icon: <ShoppingBag size={24} />, label: 'Total Orders', value: orders.length, color: '#2d7a4f' },
          { icon: <Package size={24} />, label: 'Out of Stock', value: products.filter(p => p.stock === 0).length, color: '#c0392b' },
        ].map((s, i) => (
          <Col md={4} key={i}>
            <Card className="border-0 shadow-sm">
              <Card.Body className="d-flex align-items-center gap-3">
                <div className="rounded p-3" style={{ backgroundColor: s.color + '18' }}>
                  <span style={{ color: s.color }}>{s.icon}</span>
                </div>
                <div>
                  <div className="text-muted small">{s.label}</div>
                  <div className="fw-bold fs-4" style={{ color: '#3d2314' }}>{s.value}</div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Products Table */}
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

      {/* Orders Table */}
      <Card className="border-0 shadow-sm">
        <Card.Header className="bg-white fw-bold border-bottom" style={{ color: '#3d2314' }}>Recent Orders</Card.Header>
        <Card.Body className="p-0">
          <Table hover responsive className="mb-0">
            <thead className="table-light">
              <tr><th>Order #</th><th>Customer</th><th>Phone</th><th>Total</th><th>Status</th><th>Date</th></tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr><td colSpan="6" className="text-center py-4 text-muted">No orders yet.</td></tr>
              ) : orders.map(o => (
                <tr key={o.id}>
                  <td className="fw-semibold">#{o.id}</td>
                  <td>{o.customer_name}</td>
                  <td>{o.customer_phone || '—'}</td>
                  <td>KES {o.total_amount}</td>
                  <td>
                    <Badge bg={o.status === 'Delivered' ? 'success' : o.status === 'Pending' ? 'warning' : 'danger'}
                      text={o.status === 'Pending' ? 'dark' : undefined}>{o.status}</Badge>
                  </td>
                  <td>{new Date(o.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* Add/Edit Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton className="border-0">
          <Modal.Title className="fw-bold" style={{ color: '#3d2314' }}>
            {editing ? 'Edit Product' : 'Add Product'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSave}>
          <Modal.Body>
            {error && <Alert variant="danger" className="small">{error}</Alert>}

            {/* Image upload or URL */}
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
