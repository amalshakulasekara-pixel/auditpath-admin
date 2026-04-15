import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import { initStore } from './utils/store'
import Login from './pages/Login'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Firms from './pages/Firms'
import FirmDetail from './pages/FirmDetail'
import FundDetail from './pages/FundDetail'

function Guard({ children }) {
  const ok = localStorage.getItem('ap_admin_auth') === 'true'
  return ok ? children : <Navigate to="/login" replace />
}

export default function App() {
  useEffect(() => { initStore() }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Guard><Layout /></Guard>}>
          <Route index element={<Dashboard />} />
          <Route path="firms" element={<Firms />} />
          <Route path="firms/:firmId" element={<FirmDetail />} />
          <Route path="firms/:firmId/funds/:fundId" element={<FundDetail />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
