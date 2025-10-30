import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Courses from './pages/Courses'
import Tests from './pages/Tests'
import Quizzes from './pages/Quizzes'
import NavBar from './components/NavBar'

const PrivateRoute = ({ children }) => {
  const user = localStorage.getItem('ocms_user')
  return user ? children : <Navigate to='/login' replace />
}

export default function App(){
  return (
    <div className="app">
      <NavBar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/courses" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/courses" element={
            <PrivateRoute><Courses /></PrivateRoute>
          } />
          <Route path="/tests" element={<PrivateRoute><Tests /></PrivateRoute>} />
          <Route path="/quizzes" element={<PrivateRoute><Quizzes /></PrivateRoute>} />
        </Routes>
      </main>
    </div>
  )
}
