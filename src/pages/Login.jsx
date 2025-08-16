import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function Login(){
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')

  const submit = async (e)=>{
    e.preventDefault()
    setErr('')
    try{
      await login(email, password)
      window.location.href = '/'
    }catch(e){
      setErr('שגיאה בהתחברות')
    }
  }

  return (
    <div className="min-h-screen grid place-items-center">
      <form onSubmit={submit} className="card w-full max-w-sm p-6">
        <h1 className="text-2xl font-bold mb-4 text-center">התחברות</h1>
        <label className="text-sm">אימייל</label>
        <input className="input mt-1 mb-3" value={email} onChange={e=>setEmail(e.target.value)} />
        <label className="text-sm">סיסמה</label>
        <input type="password" className="input mt-1 mb-4" value={password} onChange={e=>setPassword(e.target.value)} />
        {err && <div className="text-red-600 text-sm mb-2">{err}</div>}
        <button className="btn btn-primary w-full">כניסה</button>
      </form>
    </div>
  )
}
