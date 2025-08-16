import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { listOrders } from '../lib/api'

export default function Orders(){
  const { data } = useQuery({ queryKey:['orders'], queryFn: listOrders })
  const rows = data?.orders || []
  return (
    <div className="card overflow-hidden">
      <table className="table">
        <thead>
          <tr>
            <th className="th">מס'</th>
            <th className="th">לקוח</th>
            <th className="th">סכום</th>
            <th className="th">סטטוס</th>
            <th className="th">חשבונית</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(o=> (
            <tr key={o._id} className="hover:bg-gray-50">
              <td className="td">{o._id}</td>
              <td className="td">{o.shippingAddress?.fullName || o.user?.email}</td>
              <td className="td">₪ {o.total}</td>
              <td className="td">{o.status}</td>
              <td className="td">{o.invoiceUrl ? <a className="text-brand-700 underline" href={o.invoiceUrl} target="_blank">פתיחה</a> : '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
