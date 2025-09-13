import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Notes from './pages/Notes'
import NotFound from './pages/NotFound'
import { useAuth } from './contexts/AuthContext'

function Protected({ children }){
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return children
}

export default function App(){
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/notes" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/notes" element={<Protected><Notes/></Protected>} />
      <Route path="*" element={<NotFound/>} />
    </Routes>
  )
}
