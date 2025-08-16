import React, { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { adjustStock } from '../lib/api'

export default function Inventory(){
  const [form, setForm] = useState({ productId: '', warehouseId: '', delta: "1" })
  const [msg, setMsg] = useState('')
  const mut = useMutation({
    mutationFn: adjustStock,
    onSuccess: ()=> setMsg('הצלחה! המלאי עודכן.')
  })

  const submit = (e)=>{
    e.preventDefault()
    setMsg('')
    mut.mutate({ ...form, delta: Number(form.delta || 0) })
  }

  return (
    <div className="card p-6 max-w-2xl">
      <div className="text-xl font-bold mb-2">התאמת מלאי</div>
      <p className="text-sm text-gray-500 mb-4">הזן מזהי מוצר ומחסן והפרש (חיובי/שלילי).</p>
      <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <input className="input" placeholder="productId" value={form.productId} onChange={e=>setForm({...form, productId:e.target.value})} />
        <input className="input" placeholder="warehouseId" value={form.warehouseId} onChange={e=>setForm({...form, warehouseId:e.target.value})} />
        <input className="input" placeholder="delta" type="text" value={form.delta} onChange={e=>setForm({...form, delta:e.target.value})} />
        <div className="md:col-span-3">
          <button className="btn btn-primary">עדכון</button>
        </div>
      </form>
      {msg && <div className="text-green-700 mt-3">{msg}</div>}
    </div>
  )
}
