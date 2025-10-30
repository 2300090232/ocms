import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [msg,setMsg]=useState('')
  const navigate = useNavigate()

  const handleRegister = (e) => {
    e.preventDefault()
    const users = JSON.parse(localStorage.getItem('ocms_users') || '[]')
    if(users.find(u=>u.email===email)){ setMsg('User already exists'); return }
    users.push({name, email, password})
    localStorage.setItem('ocms_users', JSON.stringify(users))
    setMsg('Registered successfully. Redirecting to login...')
    setTimeout(()=>navigate('/login'), 900)
  }

  return (
    <div>
      <h2>Register</h2>
      <form className="form" onSubmit={handleRegister}>
        {msg && <div style={{color:'green'}}>{msg}</div>}
        <input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} required />
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button type="submit">Create account</button>
      </form>
    </div>
  )
}
