import React, { createContext, useContext, useEffect, useState } from 'react'
import { me, login as loginReq, logoutReq } from '../lib/api'

const AuthCtx = createContext(null)

export function AuthProvider({children}){
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    me().then(d=>{
      setUser(d.user)
    }).catch(()=>{
      setUser(null)
    }).finally(()=> setLoading(false))
  }, [])

  const login = async (email, password) => {
    const d = await loginReq({ email, password })
    setUser(d.user)
    return d.user
  }

  const logout = async () => {
    await logoutReq()
    setUser(null)
    window.location.href = '/login'
  }

  return <AuthCtx.Provider value={{user, loading, login, logout}}>{children}</AuthCtx.Provider>
}

export const useAuth = ()=> useContext(AuthCtx)
