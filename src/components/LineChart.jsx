import React from 'react'
import { LineChart as LC, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

export default function LineChart({data, dataKey='value', xKey='name'}){
  return (
    <div className="card p-4 h-72">
      <ResponsiveContainer width="100%" height="100%">
        <LC data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={xKey} />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey={dataKey} strokeWidth={2} dot={false} />
        </LC>
      </ResponsiveContainer>
    </div>
  )
}
