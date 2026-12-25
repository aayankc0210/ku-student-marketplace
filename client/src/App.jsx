import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AuthPage from './pages/auth/AuthPage'
import Cart from './pages/buyer/Cart'
import Home from './pages/buyer/Home'
import Dashboard from './pages/seller/Dashboard'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<AuthPage key="login" initialMode="login" />} />
        <Route path="/signup" element={<AuthPage key="register" initialMode="register" />} />
        <Route path="/seller" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App