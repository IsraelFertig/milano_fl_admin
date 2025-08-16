import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getSettings, updateLogo, updateFees } from '../lib/api'

export default function Settings(){
  const qc = useQueryClient()
  const { data } = useQuery({ queryKey:['settings'], queryFn: getSettings })
  const settings = data?.settings || {}

  const [logo, setLogo] = useState(settings.invoiceLogo || { publicId:'', url:'' })
  const [fee, setFee] = useState(settings.giftWrapFee || 0)

  const logoMut = useMutation({ mutationFn: updateLogo, onSuccess: ()=> qc.invalidateQueries({ queryKey:['settings'] })})
  const feeMut = useMutation({ mutationFn: updateFees, onSuccess: ()=> qc.invalidateQueries({ queryKey:['settings'] })})

  const submitLogo = (e)=>{
    e.preventDefault()
    logoMut.mutate(logo)
  }
  const submitFee = (e)=>{
    e.preventDefault()
    feeMut.mutate({ giftWrapFee: +fee })
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <form onSubmit={submitLogo} className="card p-5 space-y-3">
        <div className="font-bold text-lg">לוגו חשבונית</div>
        <input className="input" placeholder="publicId" value={logo.publicId} onChange={e=>setLogo({...logo, publicId:e.target.value})} />
        <input className="input" placeholder="url" value={logo.url} onChange={e=>setLogo({...logo, url:e.target.value})} />
        <button className="btn btn-primary w-max">שמירה</button>
      </form>

      <form onSubmit={submitFee} className="card p-5 space-y-3">
        <div className="font-bold text-lg">דמי עטיפת מתנה</div>
        <input className="input" type="number" value={fee} onChange={e=>setFee(e.target.value)} />
        <button className="btn btn-primary w-max">שמירה</button>
      </form>
    </div>
  )
}
