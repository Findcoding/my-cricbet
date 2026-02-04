import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import PlayPage from '../components/PlayPage'
import ReferralPage from '../components/ReferralPage'
import AddMoneyPage from '../components/AddMoneyPage'
import LeaderboardPage from '../components/LeaderboardPage'
import ProfilePage from '../components/ProfilePage'

export default function Dashboard() {
    const navigate = useNavigate()
    const location = useLocation()
    const [activeTab, setActiveTab] = useState('play')
    const user = JSON.parse(localStorage.getItem('user') || '{}')

    // Sync activeTab with current URL
    useEffect(() => {
        const path = location.pathname
        if (path === '/dashboard') {
            setActiveTab('play')
        } else if (path === '/referral') {
            setActiveTab('referral')
        } else if (path === '/addmoney') {
            setActiveTab('addmoney')
        } else if (path === '/leaderboard') {
            setActiveTab('leaderboard')
        } else if (path === '/profile') {
            setActiveTab('profile')
        }
    }, [location.pathname])

    const handleLogout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        navigate('/login')
    }

    const handleTabChange = (tab) => {
        setActiveTab(tab)
        // Navigate to the corresponding route
        if (tab === 'play') {
            navigate('/dashboard')
        } else {
            navigate(`/${tab}`)
        }
    }

    const renderContent = () => {
        switch (activeTab) {
            case 'play':
                return <PlayPage user={user} />
            case 'referral':
                return <ReferralPage user={user} />
            case 'addmoney':
                return <AddMoneyPage user={user} />
            case 'leaderboard':
                return <LeaderboardPage user={user} />
            case 'profile':
                return <ProfilePage user={user} onLogout={handleLogout} />
            default:
                return <PlayPage user={user} />
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pb-20 overflow-x-hidden">
            {/* Main Content */}
            <div className="min-h-screen overflow-x-hidden">
                {renderContent()}
            </div>

            {/* Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-lg border-t border-white/10 z-50">
                <div className="max-w-7xl mx-auto px-1">
                    <div className="flex items-center justify-around py-2">
                        {/* Play */}
                        <button
                            onClick={() => handleTabChange('play')}
                            className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg transition-all duration-300 ${activeTab === 'play'
                                    ? 'text-gold-500'
                                    : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-[9px] font-medium">PLAY</span>
                        </button>

                        {/* Referral */}
                        <button
                            onClick={() => handleTabChange('referral')}
                            className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg transition-all duration-300 ${activeTab === 'referral'
                                    ? 'text-gold-500'
                                    : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <span className="text-[9px] font-medium">REFERRAL</span>
                        </button>

                        {/* Add Money (Center - Highlighted) */}
                        <button
                            onClick={() => handleTabChange('addmoney')}
                            className="flex flex-col items-center justify-center -mt-6"
                        >
                            <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 ${activeTab === 'addmoney'
                                    ? 'bg-gradient-to-br from-gold-500 to-gold-600 shadow-gold-500/50'
                                    : 'bg-gradient-to-br from-slate-700 to-slate-800 shadow-slate-700/50'
                                }`}>
                                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                            </div>
                            <span className={`text-[9px] font-medium mt-1 whitespace-nowrap ${activeTab === 'addmoney' ? 'text-gold-500' : 'text-gray-400'
                                }`}>ADD MONEY</span>
                        </button>

                        {/* Leaderboard */}
                        <button
                            onClick={() => handleTabChange('leaderboard')}
                            className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg transition-all duration-300 ${activeTab === 'leaderboard'
                                    ? 'text-gold-500'
                                    : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                            <span className="text-[9px] font-medium leading-tight text-center">LEADER-<br />BOARD</span>
                        </button>

                        {/* Profile */}
                        <button
                            onClick={() => handleTabChange('profile')}
                            className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg transition-all duration-300 ${activeTab === 'profile'
                                    ? 'text-gold-500'
                                    : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            <span className="text-[9px] font-medium">PROFILE</span>
                        </button>
                    </div>
                </div>
            </nav>
        </div>
    )
}
