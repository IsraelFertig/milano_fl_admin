import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { listWarehouses, createWarehouse } from '../lib/api'

export default function Warehouses(){
  const qc = useQueryClient()
  const { data } = useQuery({ queryKey:['wh'], queryFn: listWarehouses })
  const list = data?.warehouses || []
  const [form, setForm] = useState({ name:'', address:'', isActive:true })
  const mut = useMutation({ mutationFn: createWarehouse, onSuccess: ()=>{
    setForm({ name:'', address:'', isActive:true })
    qc.invalidateQueries({ queryKey:['wh'] })
  }})

  const submit = (e)=>{
    e.preventDefault()
    mut.mutate(form)
  }

  return (
    <div className="space-y-4">
      <div className="card p-4">
        <div className="text-lg font-bold mb-3">מחסן חדש</div>
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input className="input" placeholder="שם" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
          <input className="input" placeholder="כתובת" value={form.address} onChange={e=>setForm({...form, address:e.target.value})} />
          <select className="input" value={form.isActive} onChange={e=>setForm({...form, isActive: e.target.value === 'true'})}>
            <option value="true">פעיל</option>
            <option value="false">לא פעיל</option>
          </select>
          <button className="btn btn-primary">שמירה</button>
        </form>
      </div>

      <div className="card overflow-hidden">
        <table className="table">
          <thead>
            <tr>
              <th className="th">שם</th>
              <th className="th">כתובת</th>
              <th className="th">סטטוס</th>
            </tr>
          </thead>
          <tbody>
            {list.map(w=> (
              <tr key={w._id} className="hover:bg-gray-50">
                <td className="td">{w.name}</td>
                <td className="td">{w.address}</td>
                <td className="td">{w.isActive ? 'פעיל' : 'לא פעיל'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
