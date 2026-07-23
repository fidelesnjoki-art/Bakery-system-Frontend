import { useEffect, useState, useCallback } from 'react'
import { Container, Row, Col, Card, Button, Badge, Form, InputGroup, Spinner, Alert } from 'react-bootstrap'
import { Link, useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { jwtDecode } from 'jwt-decode'
import api from '../api/api'
import { useCartStore } from '../store/useCartStore'

export default function Products() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [searchParams, setSearchParams] = useSearchParams()
  const selectedCategory = searchParams.get('category') || ''
  const { addToCart, cart } = useCartStore()

  let isAdmin = false
  try {
    const token = localStorage.getItem('access')
    if (token) isAdmin = jwtDecode(token).is_staff
  } catch {}

  const fetchProducts = useCallback(() => {
    Promise.all([api.get('products/'), api.get('categories/')])
      .then(([pRes, cRes]) => { setProducts(pRes.data); setCategories(cRes.data) })
      .catch(() => setError('Failed to load products'))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => { fetchProducts() }, [fetchProducts])

  // Available stock = actual stock minus what's already in cart
  const availableStock = (product) => {
    const inCart = cart.find(i => i.id === product.id)?.qty || 0
    return product.stock - inCart
  }

  const handleAddToCart = (p) => {
    addToCart(p)
  }

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    const matchCat = selectedCategory ? String(p.category) === selectedCategory : true
    return matchSearch && matchCat
  })

  const categoryName = id => categories.find(c => String(c.id) === String(id))?.name || ''

  if (loading) return (
    <Container className="mt-5 text-center">
      <Spinner animation="border" style={{ color: '#6b3a2a' }} />
    </Container>
  )
  if (error) return <Container className="mt-5"><Alert variant="danger">{error}</Alert></Container>

  return (
    <Container className="py-5">
      <h2 className="fw-bold mb-4" style={{ color: '#3d2314' }}>Our Products</h2>

      {/* Search & Filter */}
      <Row className="mb-3 g-3">
        <Col md={6}>
          <InputGroup>
            <InputGroup.Text style={{ backgroundColor: '#6b3a2a', border: 'none' }}>
              <Search size={16} color="#fff" />
            </InputGroup.Text>
            <Form.Control placeholder="Search products..." value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ borderColor: '#e8d5c4' }} />
          </InputGroup>
        </Col>
        <Col md={6}>
          <Form.Select value={selectedCategory}
            onChange={e => setSearchParams(e.target.value ? { category: e.target.value } : {})}
            style={{ borderColor: '#e8d5c4' }}>
            <option value="">All Categories</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </Form.Select>
        </Col>
      </Row>

      {/* Category pills */}
      <div className="d-flex gap-2 flex-wrap mb-4">
        <Button size="sm" onClick={() => setSearchParams({})}
          style={!selectedCategory
            ? { backgroundColor: '#6b3a2a', border: 'none', color: '#fff' }
            : { backgroundColor: 'transparent', borderColor: '#6b3a2a', color: '#6b3a2a' }}>
          All
        </Button>
        {categories.map(c => (
          <Button key={c.id} size="sm" onClick={() => setSearchParams({ category: c.id })}
            style={selectedCategory === String(c.id)
              ? { backgroundColor: '#6b3a2a', border: 'none', color: '#fff' }
              : { backgroundColor: 'transparent', borderColor: '#6b3a2a', color: '#6b3a2a' }}>
            {c.name}
          </Button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <Alert variant="warning">No products found.</Alert>
      ) : (
        <Row className="g-4">
          {filtered.map(p => {
            const avail = availableStock(p)
            const inCart = cart.find(i => i.id === p.id)?.qty || 0
            return (
              <Col key={p.id} xs={12} sm={6} md={4} lg={3}>
                <Card className="h-100 border-0 shadow-sm"
                  style={{ transition: 'transform 0.2s', borderColor: '#e8d5c4' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  {p.image_url || p.image ? (
                    <img src={p.image_url || `http://localhost:8001${p.image}`} alt={p.name} className="product-img"
                      style={{ borderRadius: '8px 8px 0 0' }} />
                  ) : (
                    <div className="product-img-placeholder" style={{ borderRadius: '8px 8px 0 0' }} />
                  )}
                  <Card.Body className="d-flex flex-column">
                    <div className="mb-1">
                      <Badge style={{ backgroundColor: '#e8956d', color: '#fff' }} className="small">
                        {categoryName(p.category)}
                      </Badge>
                    </div>
                    <Card.Title className="fs-6 fw-bold" style={{ color: '#3d2314' }}>{p.name}</Card.Title>
                    <div className="mt-auto">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <span className="fw-bold fs-5" style={{ color: '#6b3a2a' }}>KES {p.price}</span>
                        <Badge bg={avail > 0 ? 'success' : 'danger'}>
                          {avail > 0 ? `${avail} left` : 'Out of Stock'}
                        </Badge>
                      </div>
                      {inCart > 0 && (
                        <small style={{ color: '#e8956d' }} className="d-block mb-2">
                          {inCart} in cart
                        </small>
                      )}
                      <div className="d-flex gap-2">
                        <Button as={Link} to={`/product/${p.id}`} size="sm" className="flex-fill"
                          style={{ borderColor: '#6b3a2a', color: '#6b3a2a', backgroundColor: 'transparent' }}>
                          Details
                        </Button>
                        {!isAdmin && (
                          <Button size="sm" className="flex-fill" disabled={avail <= 0}
                            style={{ backgroundColor: avail > 0 ? '#6b3a2a' : '#ccc', border: 'none', color: '#fff' }}
                            onClick={() => handleAddToCart(p)}>
                            {avail <= 0 ? 'Out of Stock' : 'Add to Cart'}
                          </Button>
                        )}
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            )
          })}
        </Row>
      )}
    </Container>
  )
}
