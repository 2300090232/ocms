import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    const users = JSON.parse(localStorage.getItem('ocms_users') || '[]')
    const found = users.find(u => u.email === email && u.password === password)
    if(found){
      localStorage.setItem('ocms_user', JSON.stringify({name: found.name, email: found.email}))
      navigate('/courses')
    } else {
      setErr('Invalid credentials. You can register if you do not have an account.')
    }
  }

  return (
    <div>
      <h2>Login</h2>
      <form className="form" onSubmit={handleLogin}>
        {err && <div style={{color:'red'}}>{err}</div>}
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button type="submit">Login</button>
      </form>
    </div>
  )
}
