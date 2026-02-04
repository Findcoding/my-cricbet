import React, { useState } from 'react'

const LudoPage = () => {
    const [challengeAmount, setChallengeAmount] = useState('')
    const [customChallenges, setCustomChallenges] = useState([])

    const freeGames = [
        {
            id: 1,
            prize: 5,
            entry: 0,
            type: 'FREE GAME'
        }
    ]

    const openChallenges = [
        {
            id: 1,
            prize: 185,
            entry: 100,
            type: 'OPEN CHALLENGE'
        },
        {
            id: 2,
            prize: 250,
            entry: 150,
            type: 'OPEN CHALLENGE'
        }
    ]

    const ongoingMatches = [
        {
            id: 1,
            prize: 37,
            entry: 20,
            player1: { name: 'Mkm', avatar: '👤' },
            player2: { name: 'guest_feyug9888', avatar: '🙋' }
        },
        {
            id: 2,
            prize: 74,
            entry: 40,
            player1: { name: 'Player123', avatar: '👤' },
            player2: { name: 'guest_abc123', avatar: '🙋' }
        }
    ]

    const handleSetChallenge = () => {
        const amount = parseInt(challengeAmount)

        // Validate: multiple of 50 and less than 10k
        if (amount && amount % 50 === 0 && amount < 10000) {
            // Create new open challenge
            const newChallenge = {
                id: Date.now(),
                prize: amount * 1.85, // 85% profit
                entry: amount,
                type: 'OPEN CHALLENGE'
            }
            setCustomChallenges([newChallenge, ...customChallenges])
            setChallengeAmount('')
            alert(`Challenge created! Entry: ₹${amount}, Prize: ₹${newChallenge.prize}`)
        } else {
            alert('Please enter a valid amount (multiple of 50, less than ₹10,000)')
        }
    }

    // Combine default and custom challenges
    const allChallenges = [...customChallenges, ...openChallenges]

    return (
        <div className="pb-20">
            {/* Ludo Board Banner */}
            <div className="px-4 -mt-4 mb-6">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                    {/* Background Image */}
                    <div className="absolute inset-0">
                        <img
                            src="/ludo-banner.png"
                            alt="Ludo Board"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-slate-900"></div>
                    </div>

                    {/* Content */}
                    <div className="relative p-5 pb-6">
                        <div className="max-w-xs">
                            <h2 className="text-2xl font-extrabold text-white mb-1 leading-tight drop-shadow-lg">
                                LUDO GALAXY
                            </h2>
                            <p className="text-white text-sm mb-3 font-medium drop-shadow-md">
                                Play & Win Real Cash
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Challenge Amount Input */}
            <div className="px-4 mb-5">
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-xl overflow-hidden border border-slate-700">
                    <div className="flex items-stretch">
                        <div className="bg-slate-700/50 px-3 py-3 border-r border-slate-600 flex items-center">
                            <span className="text-xl font-bold text-cricket-green-400">₹</span>
                        </div>
                        <input
                            type="number"
                            value={challengeAmount}
                            onChange={(e) => setChallengeAmount(e.target.value)}
                            placeholder="Enter Challenge Amount"
                            className="flex-1 px-3 py-3 bg-transparent text-white text-sm outline-none placeholder-gray-500 min-w-0"
                        />
                        <button
                            onClick={handleSetChallenge}
                            className="bg-gradient-to-r from-cricket-green-500 to-cricket-green-600 hover:from-cricket-green-600 hover:to-cricket-green-700 px-5 py-3 text-white font-bold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-cricket-green-500/50 flex-shrink-0"
                        >
                            SET
                        </button>
                    </div>
                </div>
                <p className="text-xs text-gray-400 mt-2 px-1">Enter amount (multiple of 50, max ₹10,000)</p>
            </div>

            {/* Free Games Section */}
            <div className="px-4 mb-5">
                <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                    <span className="text-xl">🎁</span>
                    Free Games
                </h3>
                {freeGames.map((game) => (
                    <div key={game.id} className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-lg p-5 mb-3 border border-slate-700 hover:border-cricket-green-500/50 transition-all duration-300">
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex gap-6">
                                <div>
                                    <div className="text-2xl font-bold text-cricket-green-400">₹{game.prize}</div>
                                    <div className="text-xs text-gray-400 font-medium">PRIZE</div>
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-white">₹{game.entry}</div>
                                    <div className="text-xs text-gray-400 font-medium">ENTRY</div>
                                </div>
                            </div>
                            <button className="bg-gradient-to-r from-cricket-green-500 to-cricket-green-600 hover:from-cricket-green-600 hover:to-cricket-green-700 px-8 py-2.5 rounded-xl text-white font-bold text-sm shadow-lg shadow-cricket-green-500/30 transition-all duration-300 hover:scale-105">
                                PLAY
                            </button>
                        </div>
                        <div className="flex items-center gap-2 pt-3 border-t border-slate-700">
                            <span className="text-lg">🏆</span>
                            <span className="text-gray-300 font-semibold text-sm">{game.type}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Open Challenges Section */}
            <div className="px-4 mb-5">
                <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                    <span className="text-xl">🎯</span>
                    Open Challenges
                </h3>
                {allChallenges.map((challenge) => (
                    <div key={challenge.id} className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-lg p-5 mb-3 border border-slate-700 hover:border-cricket-green-500/50 transition-all duration-300">
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex gap-6">
                                <div>
                                    <div className="text-2xl font-bold text-cricket-green-400">₹{challenge.prize}</div>
                                    <div className="text-xs text-gray-400 font-medium">PRIZE</div>
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-white">₹{challenge.entry}</div>
                                    <div className="text-xs text-gray-400 font-medium">ENTRY</div>
                                </div>
                            </div>
                            <button className="bg-gradient-to-r from-cricket-green-500 to-cricket-green-600 hover:from-cricket-green-600 hover:to-cricket-green-700 px-8 py-2.5 rounded-xl text-white font-bold text-sm shadow-lg shadow-cricket-green-500/30 transition-all duration-300 hover:scale-105">
                                PLAY
                            </button>
                        </div>
                        <div className="flex items-center gap-2 pt-3 border-t border-slate-700">
                            <span className="text-lg">🏆</span>
                            <span className="text-gray-300 font-semibold text-sm">{challenge.type}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* 1v1 Matches Section */}
            <div className="px-4 mb-5">
                <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                    <span className="text-xl">⚔️</span>
                    1v1 Battles
                </h3>
                {ongoingMatches.map((match) => (
                    <div key={match.id} className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-lg p-5 mb-3 border border-slate-700 hover:border-cricket-green-500/50 transition-all duration-300 cursor-pointer">
                        <div className="flex items-center justify-between mb-3">
                            <div>
                                <div className="text-2xl font-bold text-cricket-green-400">₹{match.prize}</div>
                                <div className="text-xs text-gray-400 font-medium">PRIZE</div>
                            </div>
                            <div className="flex items-center justify-center">
                                <div className="text-3xl transform rotate-12 animate-pulse">⚔️</div>
                            </div>
                            <div className="text-right">
                                <div className="text-2xl font-bold text-white">₹{match.entry}</div>
                                <div className="text-xs text-gray-400 font-medium">ENTRY</div>
                            </div>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-slate-700">
                            <div className="flex items-center gap-2">
                                <span className="text-2xl">{match.player1.avatar}</span>
                                <span className="text-white font-medium text-sm">{match.player1.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-white font-medium text-sm">{match.player2.name}</span>
                                <span className="text-2xl">{match.player2.avatar}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default LudoPage
