import { Container, Nav, Navbar, Button, Badge } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, LogOut } from 'lucide-react'
import { useCartStore } from '../store/useCartStore'

export default function AppNavbar() {
  const { cart } = useCartStore()
  const navigate = useNavigate()
  const token = localStorage.getItem('access')
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0)

  const handleLogout = () => {
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    navigate('/login')
  }

  return (
    <Navbar bg="warning" variant="light" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold">Baketrack</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/products">Products</Nav.Link>
            {token && <Nav.Link as={Link} to="/dashboard">Dashboard</Nav.Link>}
          </Nav>
          <Nav>
            <Nav.Link as={Link} to="/cart">
              <ShoppingCart size={20} /> <Badge bg="danger">{totalItems}</Badge>
            </Nav.Link>
            {token ? (
              <Button variant="outline-dark" size="sm" onClick={handleLogout}>
                <LogOut size={16} /> Logout
              </Button>
            ) : (
              <Button as={Link} to="/login" variant="dark" size="sm">Login</Button>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}