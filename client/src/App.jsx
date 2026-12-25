import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AuthPage from './pages/auth/AuthPage'
import Cart from './pages/buyer/Cart'
import Home from './pages/buyer/Home'
import Dashboard from './pages/seller/Dashboard'
import Profile from './pages/profile/Profile'
import SellerDashboard from './pages/seller/SellerDashboard'
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/seller" element={<SellerDashboard />} />
        <Route path="/login" element={<AuthPage key="login" initialMode="login" />} />
        <Route path="/signup" element={<AuthPage key="register" initialMode="register" />} />
        <Route path="/seller" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App