import React from 'react'

export default function NoteItem({ note, onEdit, onDelete }) {
  return (
    <div className="note">
      <div className="note-head">
        <h4>{note.title}</h4>
        <div>
          <button onClick={() => onEdit(note)}>Edit</button>
          <button onClick={() => onDelete(note._id)}>Delete</button>
        </div>
      </div>
      <p className="note-body">{note.content}</p>
      <small>Created: {new Date(note.createdAt).toLocaleString()}</small>
    </div>
  )
}
