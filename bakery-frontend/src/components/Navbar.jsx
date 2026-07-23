import { Container, Nav, Navbar, Button, Badge } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { jwtDecode } from 'jwt-decode'
import { useCartStore } from '../store/useCartStore'

export default function AppNavbar() {
  const { cart } = useCartStore()
  const navigate = useNavigate()
  const token = localStorage.getItem('access')
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0)

  let isAdmin = false
  if (token) {
    try { isAdmin = jwtDecode(token).is_staff } catch {}
  }

  const handleLogout = () => {
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    navigate('/login')
  }

  return (
    <Navbar expand="lg" sticky="top" className="shadow-sm navbar-bakery" style={{ backgroundColor: '#6b3a2a' }}>
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-4 text-white">Baketrack</Navbar.Brand>
        <Navbar.Toggle style={{ borderColor: 'rgba(255,255,255,0.4)' }}>
          <span style={{ filter: 'invert(1)' }} className="navbar-toggler-icon" />
        </Navbar.Toggle>
        <Navbar.Collapse>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/products" className="text-white">Products</Nav.Link>
            {token && <Nav.Link as={Link} to="/dashboard" className="text-white">My Orders</Nav.Link>}
            {isAdmin && <Nav.Link as={Link} to="/admin" className="text-white">Admin</Nav.Link>}
          </Nav>
          <Nav className="d-flex align-items-center gap-2">
            <Nav.Link as={Link} to="/cart" className="position-relative text-white d-flex align-items-center gap-1">
              Cart
              {totalItems > 0 && (
                <Badge bg="warning" text="dark" pill style={{ fontSize: '10px' }}>
                  {totalItems}
                </Badge>
              )}
            </Nav.Link>
            {token ? (
              <Button size="sm" onClick={handleLogout}
                style={{ backgroundColor: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.4)', color: '#fff' }}>
                <LogOut size={15} className="me-1" />Logout
              </Button>
            ) : (
              <div className="d-flex gap-2">
                <Button as={Link} to="/login" size="sm"
                  style={{ backgroundColor: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.4)', color: '#fff' }}>
                  Login
                </Button>
                <Button as={Link} to="/register" size="sm"
                  style={{ backgroundColor: '#e8956d', border: 'none', color: '#fff' }}>
                  Register
                </Button>
              </div>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
