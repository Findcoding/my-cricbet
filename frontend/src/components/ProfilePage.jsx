export default function ProfilePage({ user, onLogout }) {
    const stats = {
        totalBets: 45,
        wonBets: 28,
        lostBets: 17,
        winRate: 62,
        totalEarnings: user.balance || 0
    }

    const recentActivity = [
        { type: 'win', match: 'IND vs AUS', amount: 500, date: '2 hours ago' },
        { type: 'loss', match: 'ENG vs PAK', amount: -200, date: '5 hours ago' },
        { type: 'win', match: 'SA vs NZ', amount: 350, date: '1 day ago' },
        { type: 'deposit', match: 'Added Money', amount: 1000, date: '2 days ago' },
    ]

    return (
        <div className="min-h-screen">
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-700 to-slate-800 p-6 pb-12">
                <div className="text-center">
                    {/* Avatar */}
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-cricket-green-500 to-cricket-green-600 flex items-center justify-center text-4xl font-bold text-white shadow-2xl shadow-cricket-green-500/50">
                        {user.username?.[0]?.toUpperCase() || '👤'}
                    </div>

                    <h1 className="text-2xl font-bold text-white mb-1">{user.full_name || user.username || 'User'}</h1>
                    <p className="text-gray-400 text-sm">@{user.username || 'username'}</p>

                    {/* Balance */}
                    <div className="mt-4 inline-block glass rounded-xl px-6 py-3">
                        <div className="text-xs text-gray-400 mb-1">Wallet Balance</div>
                        <div className="text-3xl font-bold text-gold-500">₹{stats.totalEarnings.toFixed(2)}</div>
                    </div>
                </div>
            </div>

            <div className="px-4 -mt-6 pb-6">
                {/* Stats Grid */}
                <div className="glass rounded-2xl p-6 mb-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Your Statistics</h3>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="bg-white/5 rounded-xl p-4 text-center">
                            <div className="text-2xl font-bold text-white mb-1">{stats.totalBets}</div>
                            <div className="text-xs text-gray-400">Total Bets</div>
                        </div>
                        <div className="bg-white/5 rounded-xl p-4 text-center">
                            <div className="text-2xl font-bold text-cricket-green-500 mb-1">{stats.wonBets}</div>
                            <div className="text-xs text-gray-400">Won Bets</div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/5 rounded-xl p-4 text-center">
                            <div className="text-2xl font-bold text-red-500 mb-1">{stats.lostBets}</div>
                            <div className="text-xs text-gray-400">Lost Bets</div>
                        </div>
                        <div className="bg-white/5 rounded-xl p-4 text-center">
                            <div className="text-2xl font-bold text-gold-500 mb-1">{stats.winRate}%</div>
                            <div className="text-xs text-gray-400">Win Rate</div>
                        </div>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="glass rounded-2xl p-6 mb-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>

                    <div className="space-y-3">
                        {recentActivity.map((activity, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${activity.type === 'win' ? 'bg-green-500/20' :
                                            activity.type === 'loss' ? 'bg-red-500/20' :
                                                'bg-blue-500/20'
                                        }`}>
                                        {activity.type === 'win' ? '✅' :
                                            activity.type === 'loss' ? '❌' :
                                                '💰'}
                                    </div>
                                    <div>
                                        <div className="font-medium text-white">{activity.match}</div>
                                        <div className="text-xs text-gray-400">{activity.date}</div>
                                    </div>
                                </div>
                                <div className={`font-bold ${activity.amount > 0 ? 'text-cricket-green-500' : 'text-red-500'
                                    }`}>
                                    {activity.amount > 0 ? '+' : ''}₹{Math.abs(activity.amount)}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Account Settings */}
                <div className="glass rounded-2xl p-6 mb-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Account Settings</h3>

                    <div className="space-y-2">
                        <button className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-300">
                            <div className="flex items-center gap-3">
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                <span className="text-white">Edit Profile</span>
                            </div>
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        <button className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-300">
                            <div className="flex items-center gap-3">
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                                <span className="text-white">Change Password</span>
                            </div>
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        <button className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-300">
                            <div className="flex items-center gap-3">
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                </svg>
                                <span className="text-white">Payment Methods</span>
                            </div>
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        <button className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-300">
                            <div className="flex items-center gap-3">
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                <span className="text-white">Transaction History</span>
                            </div>
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Support & Legal */}
                <div className="glass rounded-2xl p-6 mb-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Support & Legal</h3>

                    <div className="space-y-2">
                        <button className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-300">
                            <div className="flex items-center gap-3">
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                                <span className="text-white">Help & Support</span>
                            </div>
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        <button className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-300">
                            <div className="flex items-center gap-3">
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                <span className="text-white">Terms & Conditions</span>
                            </div>
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        <button className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-300">
                            <div className="flex items-center gap-3">
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                                <span className="text-white">Privacy Policy</span>
                            </div>
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Logout Button */}
                <button
                    onClick={onLogout}
                    className="w-full flex items-center justify-center gap-3 p-4 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-xl text-red-400 font-semibold transition-all duration-300"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Logout
                </button>

                {/* App Version */}
                <div className="text-center mt-6 text-xs text-gray-500">
                    CricBet v1.0.0
                </div>
            </div>
        </div>
    )
}
