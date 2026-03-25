import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

function UserDetailPage({ theme, onToggleTheme }) {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadUser() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('Failed to fetch user details.')
        }

        const data = await response.json()
        setUser(data)
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError('Unable to load user details at this time.')
        }
      } finally {
        setLoading(false)
      }
    }

    loadUser()

    return () => {
      controller.abort()
    }
  }, [id])

  if (loading) {
    return (
      <main className="page">
        <p className="status-message">Loading user details...</p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="page">
        <p className="status-message error">{error}</p>
        <Link to="/" className="back-link">
          Back to dashboard
        </Link>
      </main>
    )
  }

  if (!user || !user.id) {
    return (
      <main className="page">
        <p className="status-message">User not found.</p>
        <Link to="/" className="back-link">
          Back to dashboard
        </Link>
      </main>
    )
  }

  return (
    <main className="page">
      <header className="page-header detail-header">
        <div>
          <p className="eyebrow">User Profile</p>
          <h1>User Details</h1>
        </div>
        <button type="button" className="theme-toggle" onClick={onToggleTheme}>
          {theme === 'dark' ? '☀ Light' : '🌙 Dark'}
        </button>
      </header>

      <section className="detail-card detail-overview">
        <h2>{user.name}</h2>
        <p className="subtitle">@{user.username}</p>
      </section>

      <section className="detail-grid">
        <article className="detail-card">
          <h3>Contact</h3>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Phone:</strong> {user.phone}
          </p>
          <p>
            <strong>Website:</strong> {user.website}
          </p>
        </article>

        <article className="detail-card">
          <h3>Company</h3>
          <p>
            <strong>Name:</strong> {user.company?.name}
          </p>
          <p>
            <strong>Catch Phrase:</strong> {user.company?.catchPhrase}
          </p>
          <p>
            <strong>Business:</strong> {user.company?.bs}
          </p>
        </article>

        <article className="detail-card detail-card-full">
          <h3>Address</h3>
          <p>
            {user.address?.suite}, {user.address?.street}
          </p>
          <p>
            {user.address?.city}, {user.address?.zipcode}
          </p>
          <p>
            <strong>Geo:</strong> {user.address?.geo?.lat}, {user.address?.geo?.lng}
          </p>
        </article>
      </section>

      <Link to="/" className="back-link">
        ← Back to dashboard
      </Link>
    </main>
  )
}

export default UserDetailPage