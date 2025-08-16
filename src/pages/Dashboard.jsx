import React from 'react'
import StatCard from '../components/StatCard'
import LineChart from '../components/LineChart'
import BarChart from '../components/BarChart'

export default function Dashboard(){
  // נתוני דמו – תחליף בנתונים אמיתיים מה-API לפי הצורך
  const sales = [
    { name: 'ינו', value: 12000 },
    { name: 'פבר', value: 15000 },
    { name: 'מרץ', value: 18000 },
    { name: 'אפר', value: 14000 },
    { name: 'מאי', value: 22000 },
    { name: 'יונ', value: 21000 },
  ]
  const top = [
    { name: 'כיפה שחורה', value: 320 },
    { name: 'מזוזה מהודרת', value: 280 },
    { name: 'תפילין מהודר', value: 150 },
    { name: 'מגילת אסתר', value: 120 }
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="מכירות חודשיות" value="₪ 22,000" hint="+12% מהחודש שעבר" />
        <StatCard title="סך הזמנות פתוחות" value="37" hint="ממתינות לטיפול" />
        <StatCard title="מוצרים בחוסר" value="8" hint="דורש רכש" />
        <StatCard title="לקוחות חדשים" value="24" hint="7 ימים אחרונים" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LineChart data={sales} />
        <BarChart data={top} xKey="name" dataKey="value" />
      </div>
    </div>
  )
}
