import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/referral" element={<Dashboard />} />
                <Route path="/addmoney" element={<Dashboard />} />
                <Route path="/leaderboard" element={<Dashboard />} />
                <Route path="/profile" element={<Dashboard />} />
            </Routes>
        </Router>
    )
}

export default App
