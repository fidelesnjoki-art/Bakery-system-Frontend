import { Container, Table, Button, Card, Row, Col } from 'react-bootstrap'
import { useCartStore } from '../store/useCartStore'
import { Trash2, Plus, Minus } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

export default function Cart() {
  const { cart, removeFromCart, updateQty, getTotal, clearCart } = useCartStore()
  const navigate = useNavigate()

  if (cart.length === 0) return (
    <Container className="py-5 text-center" style={{ maxWidth: 480 }}>
      <h4 className="fw-bold mb-2" style={{ color: '#3d2314' }}>Your cart is empty</h4>
      <p className="text-muted mb-4">Looks like you haven't added anything yet.</p>
      <Button as={Link} to="/products" style={{ backgroundColor: '#6b3a2a', border: 'none', color: '#fff' }}>
        Browse Products
      </Button>
    </Container>
  )

  return (
    <Container className="py-5">
      <h2 className="fw-bold mb-4" style={{ color: '#3d2314' }}>Your Bag</h2>
      <Row className="g-4">
        <Col lg={8}>
          <Card className="border-0 shadow-sm">
            <Table hover responsive className="mb-0">
              <thead className="table-light">
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {cart.map(item => (
                  <tr key={item.id}>
                    <td className="fw-semibold align-middle" style={{ color: '#3d2314' }}>{item.name}</td>
                    <td className="align-middle">KES {item.price}</td>
                    <td className="align-middle">
                      <div className="d-flex align-items-center gap-2">
                        <Button size="sm" variant="outline-secondary"
                          onClick={() => updateQty(item.id, item.qty - 1)} disabled={item.qty <= 1}>
                          <Minus size={12} />
                        </Button>
                        <span className="fw-bold" style={{ minWidth: 24, textAlign: 'center' }}>{item.qty}</span>
                        <Button size="sm" variant="outline-secondary"
                          onClick={() => updateQty(item.id, item.qty + 1)}>
                          <Plus size={12} />
                        </Button>
                      </div>
                    </td>
                    <td className="fw-semibold align-middle" style={{ color: '#6b3a2a' }}>
                      KES {(item.price * item.qty).toFixed(2)}
                    </td>
                    <td className="align-middle">
                      <Button variant="outline-danger" size="sm" onClick={() => removeFromCart(item.id)}>
                        <Trash2 size={14} />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
          <Button variant="link" className="mt-2 text-muted p-0 small" onClick={clearCart}>
            Clear bag
          </Button>
        </Col>

        <Col lg={4}>
          <Card className="border-0 shadow-sm">
            <Card.Header className="fw-bold border-bottom" style={{ backgroundColor: '#fdf6f0', color: '#3d2314' }}>
              Order Summary
            </Card.Header>
            <Card.Body>
              {cart.map(item => (
                <div key={item.id} className="d-flex justify-content-between mb-2 small">
                  <span className="text-muted">{item.name} × {item.qty}</span>
                  <span>KES {(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
              <hr />
              <div className="d-flex justify-content-between fw-bold fs-5 mb-3" style={{ color: '#3d2314' }}>
                <span>Total</span>
                <span style={{ color: '#6b3a2a' }}>KES {getTotal().toFixed(2)}</span>
              </div>
              <Button className="w-100 fw-semibold" size="lg" onClick={() => navigate('/checkout')}
                style={{ backgroundColor: '#6b3a2a', border: 'none', color: '#fff' }}>
                Proceed to Checkout
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}
