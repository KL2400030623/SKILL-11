import { Link } from 'react-router-dom'

<Link to="/" className="back">⬅ Back to Dashboard</Link>
import React, { useEffect, useState } from 'react'

export default function UserList() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => { setUsers(data); setLoading(false) })
      .catch(err => { setError(err.message); setLoading(false) })
  }, [])

 if (loading) return <h3 style={{textAlign:'center'}}>⏳ Loading...</h3>
  if (error) return <p>Error: {error}</p>

  return (
    <div className="container">
      <h2>Users API</h2>
      {users.map(u => (
        <div key={u.id} className="card">
  <h4>{u.name}</h4>
  <p>📧 {u.email}</p>
  <p>📞 {u.phone}</p>
</div>
      ))}
    </div>
  )
}
