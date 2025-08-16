import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { listUsers, createUser } from '../lib/api'

export default function Staff(){
  const qc = useQueryClient()
  const { data } = useQuery({ queryKey:['users'], queryFn:listUsers })
  const users = data?.users || []
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'staff' })
  const mut = useMutation({ mutationFn: createUser, onSuccess: ()=>{
    setForm({ name:'', email:'', password:'', role:'staff' })
    qc.invalidateQueries({ queryKey:['users'] })
  }})

  const submit = (e)=>{
    e.preventDefault()
    mut.mutate(form)
  }

  return (
    <div className="space-y-4">
      <div className="card p-4">
        <div className="text-lg font-bold mb-3">יצירת עובד</div>
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-5 gap-3">
          <input className="input" placeholder="שם" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
          <input className="input" placeholder="אימייל" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
          <input className="input" placeholder="סיסמה" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
          <select className="input" value={form.role} onChange={e=>setForm({...form, role:e.target.value})}>
            <option value="staff">עובד</option>
            <option value="admin">מנהל</option>
          </select>
          <button className="btn btn-primary">שמירה</button>
        </form>
      </div>

      <div className="card overflow-hidden">
        <table className="table">
          <thead>
            <tr>
              <th className="th">שם</th>
              <th className="th">אימייל</th>
              <th className="th">תפקיד</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u=> (
              <tr key={u._id} className="hover:bg-gray-50">
                <td className="td">{u.name}</td>
                <td className="td">{u.email}</td>
                <td className="td">{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
