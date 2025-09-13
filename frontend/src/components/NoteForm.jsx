import React, { useState, useEffect } from 'react'

export default function NoteForm({ onSubmit, submitLabel = 'Save' }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  useEffect(() => {
    setTitle('')
    setContent('')
  }, [onSubmit])

  const handle = (e) => {
    e.preventDefault()
    onSubmit({ title, content })
    setTitle('')
    setContent('')
  }

  return (
    <form onSubmit={handle} className="note-form">
      <input required placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea placeholder="Content" value={content} onChange={e => setContent(e.target.value)} />
      <button type="submit">{submitLabel}</button>
    </form>
  )
}
