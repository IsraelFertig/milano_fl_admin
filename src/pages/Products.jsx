// src/pages/Products.jsx
import React, { useMemo, useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { listProducts, createProduct, deleteProduct } from '../lib/api'
import MediaUploader from '../components/MediaUploader'

export default function Products(){
  const qc = useQueryClient()
  const [q, setQ] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)

  // טופס כולל slug ומטבע
  const [form, setForm] = useState({
    title: '',
    slug: '',
    price: "0",
    stock: "0",
    currency: 'ILS',
    description: '',
    media: []
  })

  // יצירת slug אוטומטי מהשם (ניתן לערוך ידנית)
  const toSlug = (s) =>
    s.toString().trim().toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9\-א-ת]/g, '')
      .replace(/\-+/g, '-')
      .replace(/^\-+|\-+$/g, '')

  const { data } = useQuery({
    queryKey:['products', q],
    queryFn:()=>listProducts(q ? { q } : {})
  })
  const items = data?.items || []

  const createMut = useMutation({
    mutationFn: createProduct,
    onSuccess: ()=>{
      setDialogOpen(false)
      setForm({ title:'', slug:'', price:0, stock:0, currency:'ILS', description:'', media:[] })
      qc.invalidateQueries({ queryKey:['products'] })
    }
  })

  const delMut = useMutation({
    mutationFn: deleteProduct,
    onSuccess: ()=> qc.invalidateQueries({ queryKey:['products'] })
  })

  const filtered = useMemo(()=> items, [items])

  const submit = (e)=>{
    e.preventDefault()
    // שליחה מלאה לפי הדרישות של ה-API
    createMut.mutate({
      title: form.title,
      slug: form.slug || toSlug(form.title),
      description: form.description,
      price: Number(form.price || 0),
  stock: Number(form.stock || 0),
      currency: form.currency || 'ILS',
      media: form.media
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <input
          placeholder="חיפוש מוצרים..."
          className="input max-w-md"
          value={q}
          onChange={e=>setQ(e.target.value)}
        />
        <button onClick={()=>setDialogOpen(true)} className="btn btn-primary">מוצר חדש</button>
      </div>

      <div className="card overflow-hidden">
        <table className="table">
          <thead>
            <tr>
              <th className="th">שם</th>
              <th className="th">מחיר</th>
              <th className="th">מלאי</th>
              <th className="th">מדיה</th>
              <th className="th"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p=> (
              <tr key={p._id} className="hover:bg-gray-50">
                <td className="td">{p.title}</td>
                <td className="td">₪ {p.price}</td>
                <td className="td">{p.stock}</td>
                <td className="td">
                  <div className="flex gap-2">
                    {(p.media||[]).slice(0,3).map((m,i)=>(
                      m.type==='image'
                        ? <img key={i} src={m.url} className="w-10 h-10 rounded-lg object-cover"/>
                        : <video key={i} src={m.url} className="w-10 h-10 rounded-lg object-cover" />
                    ))}
                  </div>
                </td>
                <td className="td text-left">
                  <button onClick={()=>delMut.mutate(p._id)} className="btn btn-secondary">מחיקה</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {dialogOpen && (
        <div className="fixed inset-0 bg-black/30 grid place-items-center p-4">
          <form onSubmit={submit} className="card w-full max-w-2xl p-6 space-y-3">
            <div className="text-xl font-bold">מוצר חדש</div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* שם מוצר – מעדכן גם את ה-slug אם הוא ריק */}
              <div>
                <label className="text-sm">שם מוצר</label>
                <input
                  className="input mt-1"
                  value={form.title}
                  onChange={e=>{
                    const title = e.target.value
                    setForm(f=>({
                      ...f,
                      title,
                      slug: f.slug ? f.slug : toSlug(title)
                    }))
                  }}
                />
              </div>

              {/* Slug ניתן לעריכה ידנית */}
              <div>
                <label className="text-sm">Slug (כתובת)</label>
                <input
                  className="input mt-1"
                  value={form.slug}
                  onChange={e=>setForm({...form, slug:e.target.value})}
                />
              </div>

              <div>
                <label className="text-sm">מחיר</label>
                <input
                  type="text"
                  className="input mt-1"
                  value={form.price}
                  onChange={e=>setForm({...form, price:+e.target.value})}
                />
              </div>

              <div>
                <label className="text-sm">מלאי</label>
                <input
                  type="text"
                  className="input mt-1"
                  value={form.stock}
                  onChange={e=>setForm({...form, stock:+e.target.value})}
                />
              </div>

              {/* מטבע */}
              <div>
                <label className="text-sm">מטבע</label>
                <select
                  className="input mt-1"
                  value={form.currency}
                  onChange={e=>setForm({...form, currency:e.target.value})}
                >
                  <option value="ILS">ILS</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="text-sm">תיאור</label>
                <textarea
                  className="input mt-1 h-24"
                  value={form.description}
                  onChange={e=>setForm({...form, description:e.target.value})}
                />
              </div>
            </div>

            {/* העלאת תמונה/וידאו – מחזיר מערך media עם {publicId,url,type} */}
            <div>
              <label className="text-sm">מדיה</label>
              <MediaUploader
                value={form.media}
                onChange={(v)=>setForm({...form, media:v})}
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button type="button" className="btn btn-secondary" onClick={()=>setDialogOpen(false)}>ביטול</button>
              <button className="btn btn-primary">שמירה</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
