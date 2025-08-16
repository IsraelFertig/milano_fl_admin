import React, { useRef, useState } from 'react'
import { uploadImage, uploadVideo } from '../lib/api'

export default function MediaUploader({ value=[], onChange }){
  const [busy, setBusy] = useState(false)
  const imgRef = useRef()
  const vidRef = useRef()

  const handle = async (file, type) => {
    setBusy(true)
    try{
      const res = type==='image' ? await uploadImage(file) : await uploadVideo(file)
      onChange([...(value || []), res])
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input ref={imgRef} type="file" accept="image/*" className="hidden" onChange={e=>e.target.files[0] && handle(e.target.files[0], 'image')} />
        <input ref={vidRef} type="file" accept="video/*" className="hidden" onChange={e=>e.target.files[0] && handle(e.target.files[0], 'video')} />
        <button type="button" className="btn btn-secondary" onClick={()=>imgRef.current?.click()}>העלאת תמונה</button>
        <button type="button" className="btn btn-secondary" onClick={()=>vidRef.current?.click()}>העלאת וידאו</button>
        {busy && <span className="text-sm text-gray-500">מעלה...</span>}
      </div>
      <div className="grid grid-cols-3 gap-3">
        {(value||[]).map((m,i)=>(
          <div key={i} className="card overflow-hidden">
            {m.type==='image' ? <img src={m.url} className="w-full h-28 object-cover" /> : 
              <video src={m.url} className="w-full h-28 object-cover" controls />}
            <div className="p-2 text-xs text-gray-500 truncate">{m.publicId}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
