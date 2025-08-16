import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { listCoupons, createCoupon } from '../lib/api'

export default function Coupons(){
  const qc = useQueryClient()
  const { data } = useQuery({ queryKey:['coupons'], queryFn: listCoupons })
  const rows = data?.coupons || []
  const [form, setForm] = useState({ code:'', type:'percent', value:10, isActive:true })

  const mut = useMutation({ mutationFn: createCoupon, onSuccess: ()=>{
    setForm({ code:'', type:'percent', value:10, isActive:true })
    qc.invalidateQueries({ queryKey:['coupons'] })
  }})

  const submit = (e)=>{
    e.preventDefault()
    mut.mutate({ ...form, value: +form.value })
  }

  return (
    <div className="space-y-4">
      <div className="card p-4">
        <div className="font-bold mb-3">קופון חדש</div>
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-5 gap-3">
          <input className="input" placeholder="קוד" value={form.code} onChange={e=>setForm({...form, code:e.target.value})} />
          <select className="input" value={form.type} onChange={e=>setForm({...form, type:e.target.value})}>
            <option value="percent">אחוזי</option>
            <option value="amount">סכום</option>
          </select>
          <input type="number" className="input" placeholder="ערך" value={form.value} onChange={e=>setForm({...form, value:e.target.value})} />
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
              <th className="th">קוד</th>
              <th className="th">סוג</th>
              <th className="th">ערך</th>
              <th className="th">פעיל</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(c=> (
              <tr key={c._id} className="hover:bg-gray-50">
                <td className="td">{c.code}</td>
                <td className="td">{c.type}</td>
                <td className="td">{c.value}</td>
                <td className="td">{c.isActive ? 'כן' : 'לא'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
