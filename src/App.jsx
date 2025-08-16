// src/App.jsx
import React from 'react'
import { Routes, Route, Navigate, Link, useLocation, Outlet } from 'react-router-dom'
import { LogOut, Warehouse, Package, Users, Settings as Gear, Receipt, Percent, LayoutGrid } from 'lucide-react'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import Staff from './pages/Staff'
import Warehouses from './pages/Warehouses'
import Inventory from './pages/Inventory'
import Orders from './pages/Orders'
import Coupons from './pages/Coupons'
import Settings from './pages/Settings'
import Login from './pages/Login'
import { useAuth } from './context/AuthContext'

function Shell(){
  const { user, logout, loading } = useAuth()
  const loc = useLocation()

  if (loading) {
    return <div className="min-h-screen grid place-items-center text-gray-500">טוען…</div>
  }
  if (!user) {
    return <Navigate to="/login" state={{ from: loc }} replace />
  }

  return (
    <div className="min-h-screen grid grid-cols-[260px_1fr]">
      <aside className="bg-white border-r border-gray-200 p-4 flex flex-col gap-2">
        <div className="flex items-center gap-3 px-2 pb-2 border-b mb-2">
          <div className="w-10 h-10 rounded-2xl bg-brand-600 text-white grid place-items-center font-bold">IN</div>
          <div>
            <div className="font-bold">Inventory Admin</div>
            <div className="text-xs text-gray-500">{user?.email}</div>
          </div>
        </div>

        <NavItem to="/" icon={<LayoutGrid size={18}/>} label="לוח בקרה" />
        <NavItem to="/products" icon={<Package size={18}/>} label="מוצרים" />
        <NavItem to="/staff" icon={<Users size={18}/>} label="עובדים" />
        <NavItem to="/warehouses" icon={<Warehouse size={18}/>} label="מחסנים" />
        <NavItem to="/inventory" icon={<Package size={18}/>} label="מלאי" />
        <NavItem to="/orders" icon={<Receipt size={18}/>} label="הזמנות" />
        <NavItem to="/coupons" icon={<Percent size={18}/>} label="קופונים" />
        <NavItem to="/settings" icon={<Gear size={18}/>} label="הגדרות" />

        <div className="mt-auto">
          <button onClick={logout} className="btn btn-secondary w-full"><LogOut size={18}/> התנתקות</button>
        </div>
      </aside>
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  )
}

function NavItem({to, icon, label}){
  const loc = useLocation()
  const active = loc.pathname === to
  return (
    <Link to={to} className={"flex items-center gap-3 px-3 py-2 rounded-xl " + (active ? "bg-brand-50 text-brand-700" : "hover:bg-gray-100")}>
      {icon}<span>{label}</span>
    </Link>
  )
}

export default function App(){
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<Shell />}>
        <Route index element={<Dashboard/>} />
        <Route path="products" element={<Products/>} />
        <Route path="staff" element={<Staff/>} />
        <Route path="warehouses" element={<Warehouses/>} />
        <Route path="inventory" element={<Inventory/>} />
        <Route path="orders" element={<Orders/>} />
        <Route path="coupons" element={<Coupons/>} />
        <Route path="settings" element={<Settings/>} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
