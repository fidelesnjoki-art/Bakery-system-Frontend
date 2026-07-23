import { useState } from 'react'
import { Container, Row, Col, Card, Form, Button, Alert, Table } from 'react-bootstrap'
import { useNavigate, Link } from 'react-router-dom'
import { CheckCircle, LogIn } from 'lucide-react'
import { jwtDecode } from 'jwt-decode'
import api from '../api/api'
import { useCartStore } from '../store/useCartStore'

export default function Checkout() {
  const { cart, getTotal, clearCart } = useCartStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({ customer_name: '', customer_phone: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  if (cart.length === 0 && !success) {
    navigate('/cart')
    return null
  }

<<<<<<< HEAD
  // Require login at checkout
=======
>>>>>>> 0e28c4e (Initial commit)
  const token = localStorage.getItem('access')
  let isLoggedIn = false
  if (token) {
    try { jwtDecode(token); isLoggedIn = true } catch {}
  }

  if (!isLoggedIn) return (
    <Container className="py-5 text-center" style={{ maxWidth: 480 }}>
      <LogIn size={64} style={{ color: '#e8d5c4' }} className="mb-3" />
      <h4 className="fw-bold mb-2" style={{ color: '#3d2314' }}>Login to place your order</h4>
      <p className="text-muted mb-4">
        You need an account to complete your purchase. Your bag items will be saved.
      </p>
      <div className="d-flex gap-3 justify-content-center">
        <Button as={Link} to="/login" style={{ backgroundColor: '#6b3a2a', border: 'none', color: '#fff' }}>
          Login
        </Button>
        <Button as={Link} to="/register" variant="outline-secondary"
          style={{ borderColor: '#6b3a2a', color: '#6b3a2a' }}>
          Create Account
        </Button>
      </div>
    </Container>
  )

  const handleOrder = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const payload = {
        customer_name: form.customer_name,
        customer_phone: form.customer_phone,
        items: cart.map(item => ({
          product: item.id,
          quantity: item.qty,
          unit_price: item.price,
        }))
      }
      await api.post('orders/', payload)
      clearCart()
      setSuccess(true)
    } catch (err) {
      setError(err.response?.data?.detail || JSON.stringify(err.response?.data) || 'Failed to place order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (success) return (
    <Container className="py-5 text-center" style={{ maxWidth: '500px' }}>
      <CheckCircle size={72} className="text-success mb-3" />
      <h2 className="fw-bold mb-2">Order Placed!</h2>
      <p className="text-muted mb-4">Thank you, {form.customer_name}! Your order has been received and is being prepared.</p>
      <div className="d-flex gap-3 justify-content-center">
<<<<<<< HEAD
        <Button variant="warning" onClick={() => navigate('/products')}
=======
        <Button onClick={() => navigate('/products')}
>>>>>>> 0e28c4e (Initial commit)
          style={{ backgroundColor: '#6b3a2a', border: 'none', color: '#fff' }}>Continue Shopping</Button>
        <Button variant="outline-secondary" onClick={() => navigate('/dashboard')}
          style={{ borderColor: '#6b3a2a', color: '#6b3a2a' }}>View Orders</Button>
      </div>
    </Container>
  )

  return (
    <Container className="py-5">
      <h2 className="fw-bold mb-4">Checkout</h2>
      <Row className="g-4">
<<<<<<< HEAD
        {/* Order Summary */}
        <Col md={5} className="order-md-2">
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-warning fw-bold">Order Summary</Card.Header>
=======
        <Col md={5} className="order-md-2">
          <Card className="border-0 shadow-sm">
            <Card.Header className="fw-bold" style={{ backgroundColor: '#fdf6f0', color: '#3d2314' }}>Order Summary</Card.Header>
>>>>>>> 0e28c4e (Initial commit)
            <Card.Body>
              <Table size="sm" className="mb-3">
                <tbody>
                  {cart.map(item => (
                    <tr key={item.id}>
                      <td>{item.name} × {item.qty}</td>
                      <td className="text-end fw-semibold">KES {(item.price * item.qty).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
              <hr />
              <div className="d-flex justify-content-between fw-bold fs-5">
                <span>Total</span>
<<<<<<< HEAD
                <span className="text-warning">KES {getTotal().toFixed(2)}</span>
=======
                <span style={{ color: '#6b3a2a' }}>KES {getTotal().toFixed(2)}</span>
>>>>>>> 0e28c4e (Initial commit)
              </div>
            </Card.Body>
          </Card>
        </Col>

<<<<<<< HEAD
        {/* Customer Info */}
=======
>>>>>>> 0e28c4e (Initial commit)
        <Col md={7} className="order-md-1">
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-light fw-bold">Customer Information</Card.Header>
            <Card.Body>
              {error && <Alert variant="danger">{error}</Alert>}
              <Form onSubmit={handleOrder}>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name <span className="text-danger">*</span></Form.Label>
                  <Form.Control placeholder="Enter your full name" value={form.customer_name}
                    onChange={e => setForm({ ...form, customer_name: e.target.value })} required />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label>Phone Number</Form.Label>
                  <Form.Control placeholder="e.g. 0712345678" value={form.customer_phone}
                    onChange={e => setForm({ ...form, customer_phone: e.target.value })} />
                </Form.Group>
<<<<<<< HEAD
                <Button type="submit" variant="warning" size="lg" className="w-100" disabled={loading}
            style={{ backgroundColor: '#6b3a2a', border: 'none', color: '#fff' }}>
=======
                <Button type="submit" size="lg" className="w-100" disabled={loading}
                  style={{ backgroundColor: '#6b3a2a', border: 'none', color: '#fff' }}>
>>>>>>> 0e28c4e (Initial commit)
                  {loading ? 'Placing Order...' : `Place Order — KES ${getTotal().toFixed(2)}`}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}
