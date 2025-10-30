import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function NavBar(){
  const navigate = useNavigate()
  const user = localStorage.getItem('ocms_user')
  const handleLogout = () => {
    localStorage.removeItem('ocms_user')
    navigate('/login')
  }

  return (
    <nav className="nav">
      <div style={{fontWeight:700}}>OCMS</div>
      <div style={{flex:1}} />
      <Link to="/courses">Courses</Link>
      <Link to="/tests">Tests</Link>
      <Link to="/quizzes">Quizzes</Link>
      {user ? (
        <>
          <span className="muted">Hi, {JSON.parse(user).name}</span>
          <button onClick={handleLogout} style={{marginLeft:10}}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </nav>
  )
}
