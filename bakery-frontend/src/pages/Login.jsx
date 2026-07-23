import { useState } from 'react'
import { Container, Form, Button, Card, Alert } from 'react-bootstrap'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/api'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await api.post('token/', { username, password })
      localStorage.setItem('access', res.data.access)
      localStorage.setItem('refresh', res.data.refresh)
      navigate('/')
    } catch {
      setError('Invalid username or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container className="py-5 d-flex justify-content-center">
      <Card className="border-0 shadow-sm p-4" style={{ width: '100%', maxWidth: '440px' }}>
        <div className="text-center mb-4">
          <div style={{ fontSize: '48px' }}></div>
          <h2 className="fw-bold">Welcome Back</h2>
          <p className="text-muted small">Login to your Baketrack account</p>
        </div>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3">
            <Form.Label>Username</Form.Label>
            <Form.Control value={username}  onChange={e => setUsername(e.target.value)} required />
          </Form.Group>
          <Form.Group className="mb-4">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" value={password} 
              onChange={e => setPassword(e.target.value)} required />
          </Form.Group>
          <Button type="submit" variant="warning" className="w-100 fw-bold" disabled={loading}
            style={{ backgroundColor: '#6b3a2a', border: 'none', color: '#fff' }}>
            {loading ? 'Logging in...' : 'Login'}
          </Button>
        </Form>
        <p className="text-center mt-3 mb-0 text-muted small">
          No account? <Link to="/register" className="text-warning fw-semibold">Register</Link>
        </p>
      </Card>
    </Container>
  )
}
