export default function LeaderboardPage({ user }) {
    const leaderboardData = [
        { rank: 1, name: 'CricketKing', avatar: '👑', wins: 156, earnings: 45600, winRate: 78 },
        { rank: 2, name: 'BetMaster', avatar: '🏆', wins: 142, earnings: 38900, winRate: 75 },
        { rank: 3, name: 'LuckyStrike', avatar: '⭐', wins: 128, earnings: 32400, winRate: 72 },
        { rank: 4, name: 'ProPlayer', avatar: '🎯', wins: 115, earnings: 28700, winRate: 70 },
        { rank: 5, name: 'ChampionBet', avatar: '🥇', wins: 98, earnings: 24500, winRate: 68 },
        { rank: 6, name: 'WinStreak', avatar: '🔥', wins: 87, earnings: 21200, winRate: 65 },
        { rank: 7, name: 'TopGun', avatar: '✨', wins: 76, earnings: 18900, winRate: 63 },
        { rank: 8, name: 'BetPro', avatar: '💎', wins: 65, earnings: 15600, winRate: 60 },
    ]

    const currentUserRank = 15

    const getRankColor = (rank) => {
        if (rank === 1) return 'from-gold-500 to-gold-600'
        if (rank === 2) return 'from-gray-400 to-gray-500'
        if (rank === 3) return 'from-orange-600 to-orange-700'
        return 'from-slate-600 to-slate-700'
    }

    const getRankIcon = (rank) => {
        if (rank === 1) return '🥇'
        if (rank === 2) return '🥈'
        if (rank === 3) return '🥉'
        return `#${rank}`
    }

    return (
        <div className="min-h-screen">
            {/* Header */}
            <div className="bg-gradient-to-r from-orange-600 to-orange-700 p-6 pb-8">
                <div className="text-center mb-6">
                    <div className="text-5xl mb-3">🏆</div>
                    <h1 className="text-2xl font-bold text-white mb-1">Leaderboard</h1>
                    <p className="text-orange-100 text-sm">Top players this month</p>
                </div>
            </div>

            <div className="px-4 -mt-4 pb-6">
                {/* Your Rank Card */}
                <div className="glass rounded-2xl p-5 mb-6 border-2 border-gold-500/30">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cricket-green-500 to-cricket-green-600 flex items-center justify-center text-2xl">
                                {user.username?.[0]?.toUpperCase() || '👤'}
                            </div>
                            <div>
                                <div className="font-semibold text-white">{user.username || 'You'}</div>
                                <div className="text-sm text-gray-400">Your Rank: #{currentUserRank}</div>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-xl font-bold text-gold-500">₹{user.balance?.toFixed(0) || '0'}</div>
                            <div className="text-xs text-gray-400">Total Earnings</div>
                        </div>
                    </div>
                </div>

                {/* Top 3 Podium */}
                <div className="flex items-end justify-center gap-2 mb-8">
                    {/* 2nd Place */}
                    <div className="flex-1 text-center">
                        <div className="bg-gradient-to-br from-gray-400 to-gray-500 rounded-t-2xl p-4 pt-8">
                            <div className="text-4xl mb-2">{leaderboardData[1].avatar}</div>
                            <div className="text-2xl mb-1">🥈</div>
                            <div className="font-semibold text-white text-sm mb-1">{leaderboardData[1].name}</div>
                            <div className="text-xs text-gray-200">₹{leaderboardData[1].earnings}</div>
                        </div>
                        <div className="bg-gray-600/30 h-20 rounded-b-xl"></div>
                    </div>

                    {/* 1st Place */}
                    <div className="flex-1 text-center">
                        <div className="bg-gradient-to-br from-gold-500 to-gold-600 rounded-t-2xl p-4 pt-6 shadow-2xl shadow-gold-500/50">
                            <div className="text-5xl mb-2">{leaderboardData[0].avatar}</div>
                            <div className="text-3xl mb-1">🥇</div>
                            <div className="font-bold text-white mb-1">{leaderboardData[0].name}</div>
                            <div className="text-sm text-gold-100">₹{leaderboardData[0].earnings}</div>
                        </div>
                        <div className="bg-gold-600/30 h-32 rounded-b-xl"></div>
                    </div>

                    {/* 3rd Place */}
                    <div className="flex-1 text-center">
                        <div className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-t-2xl p-4 pt-10">
                            <div className="text-4xl mb-2">{leaderboardData[2].avatar}</div>
                            <div className="text-2xl mb-1">🥉</div>
                            <div className="font-semibold text-white text-sm mb-1">{leaderboardData[2].name}</div>
                            <div className="text-xs text-orange-200">₹{leaderboardData[2].earnings}</div>
                        </div>
                        <div className="bg-orange-600/30 h-16 rounded-b-xl"></div>
                    </div>
                </div>

                {/* Leaderboard List */}
                <div className="glass rounded-2xl p-4">
                    <div className="space-y-2">
                        {leaderboardData.slice(3).map((player) => (
                            <div
                                key={player.rank}
                                className="flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-300"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${getRankColor(player.rank)} flex items-center justify-center font-bold text-white text-sm`}>
                                        {player.rank}
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-2xl">{player.avatar}</span>
                                        <div>
                                            <div className="font-semibold text-white">{player.name}</div>
                                            <div className="text-xs text-gray-400">{player.wins} wins • {player.winRate}% win rate</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-cricket-green-500">₹{player.earnings.toLocaleString()}</div>
                                    <div className="text-xs text-gray-400">Earnings</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Rewards Info */}
                <div className="mt-6 glass rounded-2xl p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">🎁 Monthly Rewards</h3>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="text-xl">🥇</span>
                                <span className="text-white">1st Place</span>
                            </div>
                            <span className="font-bold text-gold-500">₹50,000</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="text-xl">🥈</span>
                                <span className="text-white">2nd Place</span>
                            </div>
                            <span className="font-bold text-gray-400">₹25,000</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="text-xl">🥉</span>
                                <span className="text-white">3rd Place</span>
                            </div>
                            <span className="font-bold text-orange-500">₹10,000</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
