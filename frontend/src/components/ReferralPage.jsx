import { useState } from 'react'

export default function ReferralPage({ user }) {
    const [copied, setCopied] = useState(false)
    const referralCode = user.username?.toUpperCase() || 'USER123'
    const referralLink = `https://cricbet.com/ref/${referralCode}`

    const handleCopy = () => {
        navigator.clipboard.writeText(referralLink)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    const referralStats = {
        totalReferrals: 12,
        activeReferrals: 8,
        earnings: 2400
    }

    const recentReferrals = [
        { name: 'Rahul K.', joined: '2 days ago', earned: 200, status: 'active' },
        { name: 'Priya S.', joined: '5 days ago', earned: 200, status: 'active' },
        { name: 'Amit P.', joined: '1 week ago', earned: 200, status: 'active' },
    ]

    return (
        <div className="min-h-screen">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 p-6 pb-8">
                <div className="text-center mb-6">
                    <div className="text-5xl mb-3">👥</div>
                    <h1 className="text-2xl font-bold text-white mb-1">Refer & Earn</h1>
                    <p className="text-purple-100 text-sm">Invite friends and earn ₹200 per referral</p>
                </div>
            </div>

            <div className="px-4 -mt-4 pb-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                    <div className="glass rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-white mb-1">{referralStats.totalReferrals}</div>
                        <div className="text-xs text-gray-400">Total</div>
                    </div>
                    <div className="glass rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-cricket-green-500 mb-1">{referralStats.activeReferrals}</div>
                        <div className="text-xs text-gray-400">Active</div>
                    </div>
                    <div className="glass rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-gold-500 mb-1">₹{referralStats.earnings}</div>
                        <div className="text-xs text-gray-400">Earned</div>
                    </div>
                </div>

                {/* Referral Code Card */}
                <div className="glass rounded-2xl p-6 mb-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Your Referral Code</h3>

                    <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl p-4 mb-4 border border-purple-500/30">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-white mb-2 tracking-wider">{referralCode}</div>
                            <div className="text-sm text-gray-400 break-all">{referralLink}</div>
                        </div>
                    </div>

                    <button
                        onClick={handleCopy}
                        className="w-full btn-primary py-3 flex items-center justify-center gap-2"
                    >
                        {copied ? (
                            <>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                Copied!
                            </>
                        ) : (
                            <>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                                Copy Link
                            </>
                        )}
                    </button>
                </div>

                {/* How it Works */}
                <div className="glass rounded-2xl p-6 mb-6">
                    <h3 className="text-lg font-semibold text-white mb-4">How it Works</h3>
                    <div className="space-y-4">
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                                <span className="text-purple-400 font-bold">1</span>
                            </div>
                            <div>
                                <div className="font-medium text-white mb-1">Share your code</div>
                                <div className="text-sm text-gray-400">Send your referral link to friends</div>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                                <span className="text-purple-400 font-bold">2</span>
                            </div>
                            <div>
                                <div className="font-medium text-white mb-1">Friend signs up</div>
                                <div className="text-sm text-gray-400">They register using your code</div>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                                <span className="text-purple-400 font-bold">3</span>
                            </div>
                            <div>
                                <div className="font-medium text-white mb-1">Earn rewards</div>
                                <div className="text-sm text-gray-400">Get ₹200 when they make first bet</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Referrals */}
                <div className="glass rounded-2xl p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Recent Referrals</h3>
                    <div className="space-y-3">
                        {recentReferrals.map((referral, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                                        <span className="text-white font-bold">{referral.name[0]}</span>
                                    </div>
                                    <div>
                                        <div className="font-medium text-white">{referral.name}</div>
                                        <div className="text-xs text-gray-400">{referral.joined}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-cricket-green-500 font-semibold">+₹{referral.earned}</div>
                                    <div className="text-xs text-gray-400 capitalize">{referral.status}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
