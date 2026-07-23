import { useEffect, useState } from 'react'
import { Container, Row, Col, Card, Table, Badge, Alert, Spinner, Button } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { User, ShoppingBag, TrendingUp } from 'lucide-react'
import { jwtDecode } from 'jwt-decode'
import api from '../api/api'

export default function UserDashboard() {
  const [orders, setOrders] = useState([])
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('access')
    if (!token) { navigate('/login'); return }
    let decoded
    try { decoded = jwtDecode(token); setUser(decoded) } catch { navigate('/login'); return }
    api.get('orders/')
      .then(res => {
        const mine = res.data.filter(o => o.customer_name === decoded.username)
        setOrders(mine)
      })
      .catch(() => setOrders([]))
      .finally(() => setLoading(false))
  }, [navigate])

  if (loading) return <Container className="mt-5 text-center"><Spinner animation="border" variant="warning" /></Container>

  const totalSpent = orders.reduce((sum, o) => sum + parseFloat(o.total_amount || 0), 0)

  return (
    <Container className="py-5">
      <h2 className="fw-bold mb-4">My Dashboard</h2>

      {/* Stats */}
      <Row className="g-3 mb-4">
        <Col md={4}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body className="d-flex align-items-center gap-3">
              <div className="rounded p-3" style={{ backgroundColor: '#6b3a2a18' }}><User size={24} style={{ color: '#6b3a2a' }} /></div>
              <div>
                <div className="text-muted small">Username</div>
                <div className="fw-bold fs-5">{user?.username || '—'}</div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body className="d-flex align-items-center gap-3">
              <div className="bg-success bg-opacity-10 rounded p-3"><ShoppingBag size={24} className="text-success" /></div>
              <div>
                <div className="text-muted small">Total Orders</div>
                <div className="fw-bold fs-5">{orders.length}</div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body className="d-flex align-items-center gap-3">
              <div className="bg-info bg-opacity-10 rounded p-3"><TrendingUp size={24} className="text-info" /></div>
              <div>
                <div className="text-muted small">Total Spent</div>
                <div className="fw-bold fs-5">KES {totalSpent.toFixed(2)}</div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Order History */}
      <Card className="border-0 shadow-sm">
        <Card.Header className="bg-white fw-bold border-bottom d-flex justify-content-between align-items-center">
          <span>Order History</span>
          <Button as={Link} to="/products" size="sm"
            style={{ backgroundColor: '#6b3a2a', border: 'none', color: '#fff' }}>+ New Order</Button>
        </Card.Header>
        <Card.Body className="p-0">
          {orders.length === 0 ? (
            <div className="text-center py-5">
              <p className="text-muted mt-2">No orders yet.</p>
              <Button as={Link} to="/products" style={{ backgroundColor: '#6b3a2a', border: 'none', color: '#fff' }}>Start Shopping</Button>
            </div>
          ) : (
            <Table hover responsive className="mb-0">
              <thead className="table-light">
                <tr>
                  <th>Order #</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id}>
                    <td className="fw-semibold">#{order.id}</td>
                    <td>{order.customer_name}</td>
                    <td>{new Date(order.created_at).toLocaleDateString()}</td>
                    <td>{order.items?.length || 0} item(s)</td>
                    <td className="fw-semibold">KES {order.total_amount}</td>
                    <td>
                      <Badge bg={
                        order.status === 'Delivered' ? 'success' :
                        order.status === 'Pending' ? 'warning' : 'danger'
                      } text={order.status === 'Pending' ? 'dark' : undefined}>
                        {order.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
    </Container>
  )
}
