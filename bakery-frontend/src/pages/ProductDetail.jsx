import { useEffect, useState } from 'react'
import { Container, Row, Col, Button, Badge, Spinner } from 'react-bootstrap'
import { useParams, Link } from 'react-router-dom'
import { ShoppingCart, ArrowLeft } from 'lucide-react'
import api from '../api/api'
import { useCartStore } from '../store/useCartStore'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [category, setCategory] = useState(null)
  const [qty, setQty] = useState(1)
  const { addToCart, cart } = useCartStore()

  useEffect(() => {
    api.get(`products/${id}/`).then(res => {
      setProduct(res.data)
      if (res.data.category) {
        api.get(`categories/${res.data.category}/`).then(c => setCategory(c.data)).catch(() => {})
      }
    })
  }, [id])

  if (!product) return (
    <Container className="mt-5 text-center">
      <Spinner animation="border" style={{ color: '#6b3a2a' }} />
    </Container>
  )

  const cartItem = cart.find(i => i.id === product.id)

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product)
  }

  return (
    <Container className="py-5">
      <Button as={Link} to="/products" variant="outline-secondary" size="sm" className="mb-4"
        style={{ borderColor: '#6b3a2a', color: '#6b3a2a' }}>
        <ArrowLeft size={16} className="me-1" />Back to Products
      </Button>
      <Row className="g-4">
        <Col md={5}>
          {product.image_url || product.image ? (
            <img src={product.image_url || `http://bakery-system-backend-894x.onrender.com{p.image}}`} alt={product.name}
              className="product-img-placeholder-lg"
              style={{ width: '100%', height: '360px', objectFit: 'cover', borderRadius: '12px', display: 'block' }} />
          ) : (
            <div className="product-img-placeholder-lg" />
          )}
        </Col>
        <Col md={7}>
          <div className="mb-2">
            {category && (
              <Badge className="me-2" style={{ backgroundColor: '#e8956d', color: '#fff' }}>{category.name}</Badge>
            )}
            <Badge bg={product.stock > 0 ? 'success' : 'danger'}>
              {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
            </Badge>
          </div>
          <h1 className="fw-bold mb-2" style={{ color: '#3d2314' }}>{product.name}</h1>
          <h2 className="fw-bold mb-3" style={{ color: '#6b3a2a' }}>KES {product.price}</h2>

          <p className="mb-3" style={{ color: '#7a5c4e' }}>
            {product.description || `Freshly baked ${product.name.toLowerCase()} made with the finest ingredients. Available in ${product.unit} units.`}
          </p>

          <div className="mb-3" style={{ color: '#7a5c4e', fontSize: '14px' }}>
            <span className="me-3"><strong>Unit:</strong> {product.unit}</span>
            <span><strong>Stock:</strong> {product.stock} available</span>
          </div>

          {product.stock > 0 && (
            <div className="d-flex align-items-center gap-3 mb-4">
              <div className="d-flex align-items-center border rounded" style={{ borderColor: '#e8d5c4' }}>
                <Button variant="light" size="sm" onClick={() => setQty(q => Math.max(1, q - 1))}>−</Button>
                <span className="px-3 fw-bold" style={{ color: '#3d2314' }}>{qty}</span>
                <Button variant="light" size="sm" onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</Button>
              </div>
              <span style={{ color: '#7a5c4e', fontSize: '13px' }}>Max: {product.stock}</span>
            </div>
          )}

          <div className="d-flex gap-3 flex-wrap">
            <Button size="lg" disabled={product.stock === 0} onClick={handleAddToCart}
              style={{ backgroundColor: '#6b3a2a', border: 'none', color: '#fff' }}>
              <ShoppingCart size={18} className="me-2" />
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </Button>
            {cartItem && (
              <Button as={Link} to="/cart" size="lg"
                style={{ backgroundColor: 'transparent', borderColor: '#6b3a2a', color: '#6b3a2a' }}>
                View Cart ({cartItem.qty} in cart)
              </Button>
            )}
          </div>
        </Col>
      </Row>
    </Container>
  )
}
