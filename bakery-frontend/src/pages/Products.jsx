import { useEffect, useState } from 'react'
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import api from '../api/api'
import { useCartStore } from '../store/useCartStore'

export default function Products() {
  const [products, setProducts] = useState([])
  const [category, setCategory] = useState('')
  const [search, setSearch] = useState('')
  const addToCart = useCartStore(state => state.addToCart)

  useEffect(() => {
    api.get('products/').then(res => setProducts(res.data))
  }, [])

  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === '' || p.category === category)
  )

  return (
    <Container className="mt-4">
      <h1 className="mb-4">Our Fresh Baked Goods</h1>
      
      <Row className="mb-3">
        <Col md={6}>
          <Form.Control placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} />
        </Col>
        <Col md={6}>
          <Form.Select value={category} onChange={e => setCategory(e.target.value)}>
            <option value="">All Categories</option>
            <option value="Cakes">Cakes</option>
            <option value="Bread">Bread</option>
            <option value="Cookies">Cookies</option>
            <option value="Doughnuts">Doughnuts</option>
            <option value="Pastries">Pastries</option>
          </Form.Select>
        </Col>
      </Row>

      <Row>
        {filtered.map(p => (
          <Col md={4} key={p.id} className="mb-4">
            <Card>
              {p.image && <Card.Img variant="top" src={p.image} height="200" style={{objectFit: 'cover'}} />}
              <Card.Body>
                <Card.Title>{p.name}</Card.Title>
                <Card.Text>{p.description?.slice(0, 80)}...</Card.Text>
                <Card.Text className="fw-bold">KES {p.price}</Card.Text>
                <Card.Text>Stock: {p.stock}</Card.Text>
                <Button variant="warning" onClick={() => addToCart(p)}>Add to Cart</Button>{' '}
                <Button as={Link} to={`/product/${p.id}`} variant="outline-secondary">View</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  )
}