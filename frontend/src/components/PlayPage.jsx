import { useState } from 'react'
import LudoPage from './LudoPage'

export default function PlayPage({ user }) {
    const [selectedCategory, setSelectedCategory] = useState('alllive')

    const allMatches = [
        {
            id: 1,
            team1: { name: 'India', code: 'IN', score: '245/6', overs: '45.2' },
            team2: { name: 'Australia', code: 'AU', score: '198/8', overs: '40.0' },
            status: 'LIVE',
            type: 'ODI',
            venue: 'Mumbai Stadium',
            category: 'international'
        },
        {
            id: 2,
            team1: { name: 'England', code: 'EN', score: '156/4', overs: '18.3' },
            team2: { name: 'Pakistan', code: 'PK', score: '142/7', overs: '20.0' },
            status: 'LIVE',
            type: 'T20',
            venue: 'Lords Cricket Ground',
            category: 'international'
        },
        {
            id: 3,
            team1: { name: 'Mumbai Indians', code: 'MI', score: '178/5', overs: '19.2' },
            team2: { name: 'Chennai Super Kings', code: 'CSK', score: '165/8', overs: '20.0' },
            status: 'LIVE',
            type: 'T20',
            venue: 'Wankhede Stadium',
            category: 'ipl'
        },
        {
            id: 4,
            team1: { name: 'Royal Challengers', code: 'RCB', score: '-', overs: '-' },
            team2: { name: 'Delhi Capitals', code: 'DC', score: '-', overs: '-' },
            status: 'UPCOMING',
            type: 'T20',
            venue: 'Chinnaswamy Stadium',
            startTime: '7:30 PM',
            category: 'ipl'
        },
        {
            id: 5,
            team1: { name: 'Mumbai Indians W', code: 'MI', score: '145/6', overs: '18.5' },
            team2: { name: 'Delhi Capitals W', code: 'DC', score: '132/9', overs: '20.0' },
            status: 'LIVE',
            type: 'T20',
            venue: 'DY Patil Stadium',
            category: 'wpl'
        },
        {
            id: 6,
            team1: { name: 'South Africa', code: 'SA', score: '-', overs: '-' },
            team2: { name: 'New Zealand', code: 'NZ', score: '-', overs: '-' },
            status: 'UPCOMING',
            type: 'TEST',
            venue: 'Cape Town',
            startTime: '2:30 PM',
            category: 'international'
        },
        {
            id: 7,
            team1: { name: 'Karnataka', code: 'KAR', score: '245/6', overs: '48.2' },
            team2: { name: 'Tamil Nadu', code: 'TN', score: '198/9', overs: '50.0' },
            status: 'LIVE',
            type: 'ODI',
            venue: 'M Chinnaswamy Stadium',
            category: 'domestic'
        },
        {
            id: 8,
            team1: { name: 'Big Bash Stars', code: 'BBS', score: '167/5', overs: '17.4' },
            team2: { name: 'Thunder Strikers', code: 'TS', score: '152/8', overs: '20.0' },
            status: 'LIVE',
            type: 'T20',
            venue: 'Sydney Cricket Ground',
            category: 'league'
        }
    ]

    const categories = [
        { id: 'promo', name: 'Promo', icon: '🎁', badge: null },
        { id: 'alllive', name: 'All Live', icon: '🔥', badge: 'LIVE' },
        { id: 'ipl', name: 'IPL', icon: '🏏', badge: null },
        { id: 'international', name: 'International', icon: '🌍', badge: null },
        { id: 'wpl', name: 'WPL', icon: '👩', badge: null },
        { id: 'domestic', name: 'Domestic', icon: '🏠', badge: null },
        { id: 'league', name: 'League', icon: '🏆', badge: null },
        { id: 'ludo', name: 'Ludo', icon: '🎲', badge: null },
    ]

    // Filter matches based on selected category
    const getFilteredMatches = () => {
        if (selectedCategory === 'alllive') {
            return allMatches.filter(match => match.status === 'LIVE')
        }
        if (selectedCategory === 'promo') {
            return allMatches.slice(0, 2) // Show promotional matches
        }
        return allMatches.filter(match => match.category === selectedCategory)
    }

    const filteredMatches = getFilteredMatches()

    // Render LudoPage if Ludo category is selected
    if (selectedCategory === 'ludo') {
        return (
            <div className="min-h-screen bg-slate-900">
                {/* Header */}
                <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-4 py-4 flex items-center justify-between sticky top-0 z-50 shadow-lg">
                    <div>
                        <h1 className="text-2xl font-bold text-white">Ludo</h1>
                        <p className="text-sm text-gray-400">Play & Win</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="bg-gradient-to-r from-cricket-green-500 to-cricket-green-600 px-4 py-2 rounded-xl shadow-lg">
                            <div className="text-xs text-white opacity-90">Balance</div>
                            <div className="text-lg font-bold text-white">₹{user?.balance || 0}</div>
                        </div>
                    </div>
                </div>

                {/* Category Circles */}
                <div className="px-4 mb-6">
                    <div className="flex gap-4 overflow-x-auto overflow-y-hidden pt-3 pb-2 -mx-4 px-4" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setSelectedCategory(category.id)}
                                className="flex flex-col items-center justify-center flex-shrink-0 group"
                            >
                                <div className="relative">
                                    <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 border-2 ${selectedCategory === category.id
                                        ? 'bg-gradient-to-br from-cricket-green-500 to-cricket-green-600 border-cricket-green-400 scale-110 shadow-cricket-green-500/50'
                                        : 'bg-slate-800 border-slate-700 group-hover:scale-105 group-hover:border-slate-600'
                                        }`}>
                                        <span className="text-2xl">{category.icon}</span>
                                    </div>
                                    {category.badge && (
                                        <div className="absolute -top-1 right-0 bg-red-500 text-white text-[7px] font-bold px-1.5 py-0.5 rounded-md shadow-lg z-10">
                                            {category.badge}
                                        </div>
                                    )}
                                </div>
                                <span className={`text-xs mt-2 font-medium transition-colors text-center whitespace-nowrap ${selectedCategory === category.id ? 'text-cricket-green-400' : 'text-gray-400'
                                    }`}>
                                    {category.name}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                <LudoPage />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-900">
            {/* Header */}
            <div className="bg-gradient-to-r from-cricket-green-600 to-cricket-green-700 p-6 pb-6 rounded-b-3xl">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-1">Live Matches</h1>
                        <p className="text-cricket-green-100 text-sm">Place your bets now!</p>
                    </div>
                    <div className="bg-cricket-green-800/50 backdrop-blur-sm rounded-2xl px-5 py-3 border border-cricket-green-500/30">
                        <div className="text-xs text-cricket-green-200 mb-1">Balance</div>
                        <div className="text-2xl font-bold text-gold-400">₹{user.balance?.toFixed(2) || '1000.00'}</div>
                    </div>
                </div>
            </div>

            {/* Welcome Bonus Banner */}
            <div className="px-4 -mt-4 mb-8">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                    {/* Background Image */}
                    <div className="absolute inset-0">
                        <img
                            src="/cricket-banner.png"
                            alt="Cricket Stadium"
                            className="w-full h-full object-cover"
                        />
                        {/* Overlay for better text readability */}
                        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
                    </div>

                    {/* Floating Coins */}
                    <div className="absolute top-4 right-8 text-4xl animate-bounce" style={{ animationDelay: '0s', animationDuration: '2s' }}>💰</div>
                    <div className="absolute top-8 right-20 text-3xl animate-bounce" style={{ animationDelay: '0.3s', animationDuration: '2.2s' }}>💰</div>

                    {/* Content */}
                    <div className="relative p-6 pb-8">
                        <div className="max-w-xs">
                            <h2 className="text-3xl font-extrabold text-white mb-2 leading-tight drop-shadow-lg">
                                INSTANT WELCOME BONUS
                            </h2>
                            <p className="text-white text-lg mb-5 font-medium drop-shadow-md">
                                Get 100% up to ₹30,000
                            </p>
                            <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3.5 px-10 rounded-xl shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 text-lg">
                                Claim Bonus
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Category Circles */}
            <div className="px-4 mb-6">
                <div className="flex gap-4 overflow-x-auto overflow-y-hidden pt-3 pb-2 -mx-4 px-4" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setSelectedCategory(category.id)}
                            className="flex flex-col items-center justify-center flex-shrink-0 group"
                        >
                            <div className="relative">
                                <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 border-2 ${selectedCategory === category.id
                                    ? 'bg-gradient-to-br from-cricket-green-500 to-cricket-green-600 border-cricket-green-400 scale-110 shadow-cricket-green-500/50'
                                    : 'bg-slate-800 border-slate-700 group-hover:scale-105 group-hover:border-slate-600'
                                    }`}>
                                    <span className="text-2xl">{category.icon}</span>
                                </div>
                                {category.badge && (
                                    <div className="absolute -top-1 right-0 bg-red-500 text-white text-[7px] font-bold px-1.5 py-0.5 rounded-md shadow-lg z-10">
                                        {category.badge}
                                    </div>
                                )}
                            </div>
                            <span className={`text-xs mt-2 font-medium transition-colors text-center whitespace-nowrap ${selectedCategory === category.id ? 'text-cricket-green-400' : 'text-gray-400'
                                }`}>
                                {category.name}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Matches List */}
            <div className="px-4 pb-6">
                <div className="space-y-4">
                    {filteredMatches.map((match) => (
                        <div key={match.id} className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-5 border border-slate-700/50 hover:border-slate-600/50 transition-all duration-300">
                            {/* Match Header */}
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${match.status === 'LIVE'
                                        ? 'bg-red-500 text-white animate-pulse'
                                        : 'bg-blue-500/20 text-blue-400'
                                        }`}>
                                        {match.status}
                                    </span>
                                    <span className="text-xs text-gray-400 font-medium">{match.type}</span>
                                </div>
                                <div className="text-xs text-gray-400">{match.venue}</div>
                            </div>

                            {/* Teams */}
                            <div className="space-y-4 mb-5">
                                {/* Team 1 */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center border-2 border-slate-600 font-bold text-white text-sm">
                                            {match.team1.code}
                                        </div>
                                        <div>
                                            <div className="font-semibold text-white text-lg">{match.team1.name}</div>
                                            {match.status === 'LIVE' && (
                                                <div className="text-xs text-gray-400">{match.team1.overs} overs</div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-2xl font-bold text-white">{match.team1.score}</div>
                                    </div>
                                </div>

                                {/* Team 2 */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center border-2 border-slate-600 font-bold text-white text-sm">
                                            {match.team2.code}
                                        </div>
                                        <div>
                                            <div className="font-semibold text-white text-lg">{match.team2.name}</div>
                                            {match.status === 'LIVE' && (
                                                <div className="text-xs text-gray-400">{match.team2.overs} overs</div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-2xl font-bold text-white">{match.team2.score}</div>
                                    </div>
                                </div>
                            </div>

                            {/* Betting Options */}
                            {match.status === 'LIVE' ? (
                                <div className="grid grid-cols-2 gap-3">
                                    <button className="bg-gradient-to-r from-cricket-green-600 to-cricket-green-700 hover:from-cricket-green-700 hover:to-cricket-green-800 text-white font-bold py-3.5 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg">
                                        Bet on {match.team1.code}
                                    </button>
                                    <button className="bg-gradient-to-r from-cricket-green-600 to-cricket-green-700 hover:from-cricket-green-700 hover:to-cricket-green-800 text-white font-bold py-3.5 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg">
                                        Bet on {match.team2.code}
                                    </button>
                                </div>
                            ) : (
                                <div className="text-center py-3 bg-slate-700/50 rounded-xl border border-slate-600/50">
                                    <div className="text-sm text-gray-300 font-medium">Starts at {match.startTime}</div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredMatches.length === 0 && (
                    <div className="text-center py-16 bg-slate-800/50 rounded-2xl border border-slate-700/50">
                        <div className="text-6xl mb-4">🏏</div>
                        <h3 className="text-xl font-semibold text-white mb-2">No Matches Found</h3>
                        <p className="text-gray-400">Try selecting a different category</p>
                    </div>
                )}
            </div>
        </div>
    )
}
