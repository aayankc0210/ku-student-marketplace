import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AuthPage from './pages/auth/AuthPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AuthPage key="login" initialMode="login" />} />
        <Route path="/login" element={<AuthPage key="login" initialMode="login" />} />
        <Route path="/signup" element={<AuthPage key="register" initialMode="register" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
