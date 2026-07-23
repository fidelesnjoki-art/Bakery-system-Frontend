import { useState } from 'react'
import { Container, Form, Button, Card, Alert } from 'react-bootstrap'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/api'

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleRegister = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await api.post('register/', form)
      navigate('/login')
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container className="py-5 d-flex justify-content-center">
      <Card className="border-0 shadow-sm p-4" style={{ width: '100%', maxWidth: '440px' }}>
        <div className="text-center mb-4">
          <div style={{ fontSize: '48px' }}></div>
          <h2 className="fw-bold">Create Account</h2>
          <p className="text-muted small">Join Baketrack to start ordering</p>
        </div>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleRegister}>
          <Form.Group className="mb-3">
            <Form.Label>Username</Form.Label>
            <Form.Control value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          </Form.Group>
          <Form.Group className="mb-4">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
          </Form.Group>
          <Button type="submit" variant="warning" className="w-100 fw-bold" disabled={loading}
            style={{ backgroundColor: '#6b3a2a', border: 'none', color: '#fff' }}>
            {loading ? 'Creating Account...' : 'Register'}
          </Button>
        </Form>
        <p className="text-center mt-3 mb-0 text-muted small">
          Already have an account? <Link to="/login" className="text-warning fw-semibold">Login</Link>
        </p>
      </Card>
    </Container>
  )
}
