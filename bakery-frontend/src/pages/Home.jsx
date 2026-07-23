import { useEffect, useState } from 'react'
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap'
import { Link } from 'react-router-dom'
<<<<<<< HEAD
import { ShoppingBag, Clock, Award, Truck } from 'lucide-react'
=======
import { ShoppingBag } from 'lucide-react'
>>>>>>> 0e28c4e (Initial commit)
import api from '../api/api'
import { useCartStore } from '../store/useCartStore'

export default function Home() {
  const [featured, setFeatured] = useState([])
  const [categories, setCategories] = useState([])
  const { addToCart } = useCartStore()

  useEffect(() => {
    api.get('products/').then(res => setFeatured(res.data.slice(0, 4))).catch(() => {})
    api.get('categories/').then(res => setCategories(res.data)).catch(() => {})
  }, [])

  return (
    <div>
<<<<<<< HEAD
      {/* Hero */}
=======
>>>>>>> 0e28c4e (Initial commit)
      <div style={{ background: 'linear-gradient(135deg, #6b3a2a 0%, #8b4e3b 60%, #e8956d 100%)', minHeight: '480px' }}
        className="d-flex align-items-center">
        <Container>
          <Row className="align-items-center py-5">
            <Col md={6} className="text-white">
              <h1 className="display-3 fw-bold mb-3" style={{ letterSpacing: '-1px' }}>
                Fresh Baked<br />Every Day
              </h1>
              <p className="lead mb-4" style={{ opacity: 0.88 }}>
                Handcrafted breads, cakes, and pastries made with love.
                Order online and enjoy the taste of home.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Button as={Link} to="/products" size="lg" className="px-4 fw-semibold"
                  style={{ backgroundColor: '#e8956d', border: 'none' }}>
                  <ShoppingBag size={18} className="me-2" />Order Now
                </Button>
                <Button as={Link} to="/products" variant="outline-light" size="lg" className="px-4">
                  View Menu
                </Button>
              </div>
            </Col>
            <Col md={6} className="text-center mt-4 mt-md-0">
              <img src="https://images.unsplash.com/photo-1598373182133-52452f7691ef?q=80&w=600&auto=format&fit=crop" alt="Fresh bread"
                style={{ width: '100%', maxWidth: 420, borderRadius: 16, boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }} />
            </Col>
          </Row>
        </Container>
      </div>

<<<<<<< HEAD
      {/* Features strip */}
=======
>>>>>>> 0e28c4e (Initial commit)
      <div style={{ backgroundColor: '#fdf6f0', borderBottom: '1px solid #e8d5c4' }} className="py-4">
        <Container>
          <Row className="text-center g-3">
            {[
<<<<<<< HEAD
              {  title: 'Fresh Daily', text: 'Baked fresh every morning' },
              {  title: 'Quality Ingredients', text: 'Only the finest ingredients' },
              { title: 'Fast Delivery', text: 'Same-day delivery available' },
              {  title: 'Easy Ordering', text: 'Order online in minutes' },
            ].map((f, i) => (
              <Col key={i} xs={6} md={3}>
                <div className="p-3">
                  <div className="mb-2" style={{ color: '#6b3a2a' }}>{f.icon}</div>
=======
              { title: 'Fresh Daily', text: 'Baked fresh every morning' },
              { title: 'Quality Ingredients', text: 'Only the finest ingredients' },
              { title: 'Fast Delivery', text: 'Same-day delivery available' },
              { title: 'Easy Ordering', text: 'Order online in minutes' },
            ].map((f, i) => (
              <Col key={i} xs={6} md={3}>
                <div className="p-3">
>>>>>>> 0e28c4e (Initial commit)
                  <h6 className="fw-bold mb-1" style={{ color: '#3d2314' }}>{f.title}</h6>
                  <small style={{ color: '#7a5c4e' }}>{f.text}</small>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </div>

<<<<<<< HEAD
      {/* Categories */}
=======
>>>>>>> 0e28c4e (Initial commit)
      {categories.length > 0 && (
        <Container className="py-5">
          <h2 className="fw-bold mb-4 text-center" style={{ color: '#3d2314' }}>Shop by Category</h2>
          <Row className="g-3 justify-content-center">
            {categories.map(cat => (
              <Col key={cat.id} xs={6} sm={4} md={2}>
                <Link to={`/products?category=${cat.id}`} className="text-decoration-none">
                  <Card className="text-center border-0 shadow-sm h-100 py-3"
                    style={{ cursor: 'pointer', transition: 'transform 0.2s', backgroundColor: '#fff', borderColor: '#e8d5c4' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                    <Card.Body className="p-2">
                      <small className="fw-semibold" style={{ color: '#6b3a2a' }}>{cat.name}</small>
                    </Card.Body>
                  </Card>
                </Link>
              </Col>
            ))}
          </Row>
        </Container>
      )}

<<<<<<< HEAD
      {/* Featured Products */}
=======
>>>>>>> 0e28c4e (Initial commit)
      {featured.length > 0 && (
        <div style={{ backgroundColor: '#fdf6f0', borderTop: '1px solid #e8d5c4', borderBottom: '1px solid #e8d5c4' }} className="py-5">
          <Container>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 className="fw-bold mb-0" style={{ color: '#3d2314' }}>Featured Products</h2>
              <Button as={Link} to="/products" variant="outline-secondary"
                style={{ borderColor: '#6b3a2a', color: '#6b3a2a' }}>View All</Button>
            </div>
            <Row className="g-4">
              {featured.map(p => (
                <Col key={p.id} xs={12} sm={6} md={3}>
                  <Card className="h-100 border-0 shadow-sm"
                    style={{ transition: 'transform 0.2s', borderColor: '#e8d5c4' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                    {p.image_url || p.image ? (
                      <img src={p.image_url || `http://localhost:8001${p.image}`} alt={p.name} className="product-img" style={{ borderRadius: '8px 8px 0 0' }} />
                    ) : (
                      <div className="product-img-placeholder" style={{ borderRadius: '8px 8px 0 0' }} />
                    )}
                    <Card.Body className="d-flex flex-column">
                      <Card.Title className="fs-6 fw-bold" style={{ color: '#3d2314' }}>{p.name}</Card.Title>
                      <div className="mt-auto">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <span className="fw-bold fs-5" style={{ color: '#6b3a2a' }}>KES {p.price}</span>
                          <Badge bg={p.stock > 0 ? 'success' : 'danger'} className="small">
                            {p.stock > 0 ? 'In Stock' : 'Out of Stock'}
                          </Badge>
                        </div>
                        <div className="d-flex gap-2">
                          <Button as={Link} to={`/product/${p.id}`} size="sm" className="flex-fill"
                            style={{ borderColor: '#6b3a2a', color: '#6b3a2a', backgroundColor: 'transparent' }}>
                            Details
                          </Button>
                          <Button size="sm" className="flex-fill" disabled={p.stock === 0}
                            style={{ backgroundColor: '#6b3a2a', border: 'none', color: '#fff' }}
                            onClick={() => addToCart(p)}>
                            Add to Cart
                          </Button>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Container>
        </div>
      )}

<<<<<<< HEAD
      {/* About */}
=======
>>>>>>> 0e28c4e (Initial commit)
      <Container className="py-5">
        <Row className="align-items-center g-4">
          <Col md={6} className="text-center">
            <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=600&auto=format&fit=crop" alt="Baker"
              style={{ width: '100%', maxWidth: 400, borderRadius: 16, boxShadow: '0 4px 20px rgba(107,58,42,0.2)' }} />
          </Col>
          <Col md={6}>
            <h2 className="fw-bold mb-3" style={{ color: '#3d2314' }}>About Baketrack</h2>
            <p className="mb-3" style={{ color: '#7a5c4e' }}>
              We are a family-owned bakery passionate about bringing you the finest baked goods.
              Every item is crafted with care using traditional recipes and the freshest local ingredients.
            </p>
            <p className="mb-4" style={{ color: '#7a5c4e' }}>
              From our signature brown bread to celebration cakes and flaky pastries —
              there's something for everyone at Baketrack.
            </p>
            <Button as={Link} to="/products" size="lg"
              style={{ backgroundColor: '#6b3a2a', border: 'none', color: '#fff' }}>
              Explore Our Menu
            </Button>
          </Col>
        </Row>
      </Container>

<<<<<<< HEAD
      {/* Footer */}
=======
>>>>>>> 0e28c4e (Initial commit)
      <div style={{ backgroundColor: '#3d2314', color: '#fff' }} className="py-4 mt-3">
        <Container className="text-center">
          <p className="mb-1 fw-bold fs-5">Baketrack</p>
          <p className="mb-0" style={{ color: '#c4a090', fontSize: '13px' }}>
            © {new Date().getFullYear()} Baketrack Bakery. All rights reserved.
          </p>
        </Container>
      </div>
    </div>
  )
}
