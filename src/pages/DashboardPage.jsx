import { useMemo, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const USERS_API_URL = 'https://jsonplaceholder.typicode.com/users'

function DashboardPage({ theme, onToggleTheme }) {
  const navigate = useNavigate()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' })

  useEffect(() => {
    const controller = new AbortController()

    async function loadUsers() {
      try {
        setLoading(true)
        setError('')
        const response = await fetch(USERS_API_URL, { signal: controller.signal })

        if (!response.ok) {
          throw new Error('Failed to fetch users.')
        }

        const data = await response.json()
        setUsers(data)
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError('Unable to load users at this time.')
        }
      } finally {
        setLoading(false)
      }
    }

    loadUsers()

    return () => {
      controller.abort()
    }
  }, [])

  const filteredAndSortedUsers = useMemo(() => {
    const normalizedSearchTerm = searchTerm.trim().toLowerCase()

    const filteredUsers = users.filter((user) => {
      return (
        user.name.toLowerCase().includes(normalizedSearchTerm) ||
        user.email.toLowerCase().includes(normalizedSearchTerm)
      )
    })

    return filteredUsers.sort((a, b) => {
      const firstValue =
        sortConfig.key === 'company' ? a.company.name.toLowerCase() : a.name.toLowerCase()
      const secondValue =
        sortConfig.key === 'company' ? b.company.name.toLowerCase() : b.name.toLowerCase()

      if (firstValue < secondValue) {
        return sortConfig.direction === 'asc' ? -1 : 1
      }

      if (firstValue > secondValue) {
        return sortConfig.direction === 'asc' ? 1 : -1
      }

      return 0
    })
  }, [searchTerm, sortConfig, users])

  function handleSort(columnKey) {
    setSortConfig((current) => {
      if (current.key === columnKey) {
        return {
          ...current,
          direction: current.direction === 'asc' ? 'desc' : 'asc',
        }
      }

      return { key: columnKey, direction: 'asc' }
    })
  }

  function getSortIndicator(columnKey) {
    if (sortConfig.key !== columnKey) {
      return '↕'
    }

    return sortConfig.direction === 'asc' ? '↑' : '↓'
  }

  return (
    <main className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">BuyerForeSight Assessment</p>
          <h1>User Directory Dashboard</h1>
          <p className="subtitle">Browse users, sort records, and view full profile details.</p>
        </div>
        <button type="button" className="theme-toggle" onClick={onToggleTheme}>
          {theme === 'dark' ? '☀ Light' : '🌙 Dark'}
        </button>
      </header>

      <section className="stats-grid">
        <article className="stat-card">
          <p>Total Users</p>
          <strong>{users.length}</strong>
        </article>
        <article className="stat-card">
          <p>Visible Users</p>
          <strong>{filteredAndSortedUsers.length}</strong>
        </article>
        <article className="stat-card">
          <p>Sorted By</p>
          <strong>{sortConfig.key === 'name' ? 'Name' : 'Company'}</strong>
        </article>
      </section>

      <div className="toolbar">
        <input
          type="text"
          placeholder="Search by name or email"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className="search-input"
        />
        <button
          type="button"
          className="secondary-button"
          onClick={() => setSearchTerm('')}
          disabled={!searchTerm}
        >
          Clear
        </button>
      </div>

      {loading && <p className="status-message">Loading users...</p>}
      {error && <p className="status-message error">{error}</p>}

      {!loading && !error && (
        <div className="table-wrapper">
          <table className="users-table">
            <thead>
              <tr>
                <th>
                  <button type="button" onClick={() => handleSort('name')} className="sort-button">
                    Name {getSortIndicator('name')}
                  </button>
                </th>
                <th>Email</th>
                <th>Phone</th>
                <th>
                  <button
                    type="button"
                    onClick={() => handleSort('company')}
                    className="sort-button"
                  >
                    Company {getSortIndicator('company')}
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedUsers.map((user) => (
                <tr
                  key={user.id}
                  onClick={() => navigate(`/users/${user.id}`)}
                  className="clickable-row"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      navigate(`/users/${user.id}`)
                    }
                  }}
                >
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.company.name}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredAndSortedUsers.length === 0 && (
            <p className="status-message">No users found for your search.</p>
          )}
        </div>
      )}
    </main>
  )
}

export default DashboardPage