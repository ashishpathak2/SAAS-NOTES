import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { fetchNotes, createNote, updateNote, deleteNote, upgradeTenant } from '../api'
import NoteForm from '../components/NoteForm'
import NoteItem from '../components/NoteItem'

export default function Notes() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editing, setEditing] = useState(null)
  const [msg, setMsg] = useState(null)

  useEffect(() => {
    if (!user) { navigate('/login'); return }
    load()
  }, [user])

  async function load() {
    setLoading(true)
    try {
      const data = await fetchNotes()
      setNotes(data.notes || data)
    } catch (err) {
      console.error(err)
      setError(err.body?.message || 'Failed to load')
    } finally { setLoading(false) }
  }

  async function handleCreate(payload) {
    setError(null)
    try {
      const res = await createNote({ title: payload.title, content: payload.content })
      const n = res.note || res
      setNotes(prev => [n, ...prev])
      setMsg('Note created')
    } catch (err) {
      console.error(err)
      setError(err.body?.message || 'Create failed')
    }
  }

  async function handleUpdate(payload) {
    try {
      const res = await updateNote(editing._id, { title: payload.title, content: payload.content })
      const n = res.note || res
      setNotes(prev => prev.map(x => x._id === n._id ? n : x))
      setEditing(null)
      setMsg('Note updated')
    } catch (err) {
      console.error(err)
      setError(err.body?.message || 'Update failed')
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete note?')) return
    try {
      await deleteNote(id)
      setNotes(prev => prev.filter(n => n._id !== id))
      setMsg('Note deleted')
    } catch (err) {
      console.error(err)
      setError(err.body?.message || 'Delete failed')
    }
  }

  async function handleUpgrade() {
    try {
      await upgradeTenant(user.tenant)
      setMsg('Tenant upgraded to Pro. You can now create unlimited notes.')
      load()
    } catch (err) {
      console.error(err)
      setError(err.body?.message || 'Upgrade failed')
    }
  }

  return (
    <div className="page">
      <header className="topbar">
        <div>
          <h2>SaaS Notes</h2>
          <div className="meta">Tenant: <b>{user?.tenant}</b> &nbsp; Role: <b>{user?.role}</b></div>
        </div>
        <div>
          {user?.role === 'admin' && <button onClick={handleUpgrade}>Upgrade to Pro</button>}
          <button onClick={() => { logout(); navigate('/login') }}>Logout</button>
        </div>
      </header>

      <main className="container">
        <section className="left">
          <h3>Create note</h3>
          <NoteForm onSubmit={handleCreate} />
          {error && <p className="error">{error}</p>}
          {msg && <p className="msg">{msg}</p>}
        </section>

        <section className="right">
          <h3>Notes</h3>
          {loading ? <p>Loading...</p> : (
            notes.length === 0 ? <p>No notes yet.</p> : (
              notes.map(n => (
                <NoteItem key={n._id} note={n} onEdit={() => setEditing(n)} onDelete={handleDelete} />
              ))
            )
          )}
        </section>
      </main>

      {editing && (
        <div className="modal">
          <div className="modal-content">
            <h4>Edit note</h4>
            <NoteForm  onSubmit={handleUpdate} submitLabel="Update" />
            <button onClick={() => setEditing(null)} className="link">Close</button>
          </div>
        </div>
      )}
    </div>
  )
}
