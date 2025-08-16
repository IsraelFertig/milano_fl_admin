import React from 'react'
import { BarChart as BC, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

export default function BarChart({data, dataKey='value', xKey='name'}){
  return (
    <div className="card p-4 h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BC data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={xKey} />
          <YAxis />
          <Tooltip />
          <Bar dataKey={dataKey} />
        </BC>
      </ResponsiveContainer>
    </div>
  )
}
