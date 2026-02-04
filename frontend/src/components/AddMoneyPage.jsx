import { useState } from 'react'

export default function AddMoneyPage({ user }) {
    const [amount, setAmount] = useState('')
    const [selectedMethod, setSelectedMethod] = useState('upi')

    const quickAmounts = [100, 500, 1000, 2000, 5000, 10000]

    const paymentMethods = [
        { id: 'upi', name: 'UPI', icon: '📱', popular: true },
        { id: 'card', name: 'Debit/Credit Card', icon: '💳', popular: false },
        { id: 'netbanking', name: 'Net Banking', icon: '🏦', popular: false },
        { id: 'wallet', name: 'Wallet', icon: '👛', popular: false },
    ]

    const handleAddMoney = () => {
        if (!amount || parseFloat(amount) < 100) {
            alert('Minimum deposit amount is ₹100')
            return
        }
        alert(`Adding ₹${amount} via ${selectedMethod.toUpperCase()}`)
    }

    return (
        <div className="min-h-screen">
            {/* Header */}
            <div className="bg-gradient-to-r from-gold-600 to-gold-700 p-6 pb-8">
                <div className="text-center mb-6">
                    <div className="text-5xl mb-3">💰</div>
                    <h1 className="text-2xl font-bold text-white mb-1">Add Money</h1>
                    <p className="text-gold-100 text-sm">Deposit funds to your wallet</p>
                </div>

                {/* Current Balance */}
                <div className="glass rounded-2xl p-4 text-center">
                    <div className="text-sm text-gray-300 mb-1">Current Balance</div>
                    <div className="text-3xl font-bold text-white">₹{user.balance?.toFixed(2) || '0.00'}</div>
                </div>
            </div>

            <div className="px-4 -mt-4 pb-6">
                {/* Amount Input */}
                <div className="glass rounded-2xl p-6 mb-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Enter Amount</h3>

                    <div className="relative mb-4">
                        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-2xl text-gray-400">₹</span>
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="0"
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-2xl font-bold text-white placeholder-gray-500 focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/50"
                        />
                    </div>

                    {/* Quick Amount Buttons */}
                    <div className="grid grid-cols-3 gap-3">
                        {quickAmounts.map((amt) => (
                            <button
                                key={amt}
                                onClick={() => setAmount(amt.toString())}
                                className="py-3 px-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold-500 text-white font-semibold transition-all duration-300"
                            >
                                ₹{amt}
                            </button>
                        ))}
                    </div>

                    <div className="mt-4 text-xs text-gray-400 text-center">
                        Minimum deposit: ₹100 • Maximum deposit: ₹1,00,000
                    </div>
                </div>

                {/* Payment Methods */}
                <div className="glass rounded-2xl p-6 mb-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Payment Method</h3>

                    <div className="space-y-3">
                        {paymentMethods.map((method) => (
                            <button
                                key={method.id}
                                onClick={() => setSelectedMethod(method.id)}
                                className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-300 ${selectedMethod === method.id
                                        ? 'bg-gold-500/20 border-2 border-gold-500'
                                        : 'bg-white/5 border-2 border-white/10 hover:bg-white/10'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-3xl">{method.icon}</span>
                                    <div className="text-left">
                                        <div className="font-semibold text-white">{method.name}</div>
                                        {method.popular && (
                                            <div className="text-xs text-gold-500">Most Popular</div>
                                        )}
                                    </div>
                                </div>
                                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedMethod === method.id
                                        ? 'border-gold-500 bg-gold-500'
                                        : 'border-white/30'
                                    }`}>
                                    {selectedMethod === method.id && (
                                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                    )}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Offers */}
                <div className="glass rounded-2xl p-6 mb-6">
                    <h3 className="text-lg font-semibold text-white mb-4">🎁 Special Offers</h3>

                    <div className="space-y-3">
                        <div className="bg-gradient-to-r from-green-500/20 to-green-600/20 border border-green-500/30 rounded-xl p-4">
                            <div className="flex items-center justify-between mb-2">
                                <div className="font-semibold text-green-400">First Deposit Bonus</div>
                                <div className="text-xs bg-green-500 text-white px-2 py-1 rounded-full">NEW</div>
                            </div>
                            <div className="text-sm text-gray-300">Get 100% bonus up to ₹1000 on your first deposit</div>
                        </div>

                        <div className="bg-gradient-to-r from-purple-500/20 to-purple-600/20 border border-purple-500/30 rounded-xl p-4">
                            <div className="font-semibold text-purple-400 mb-2">Cashback Offer</div>
                            <div className="text-sm text-gray-300">Get 10% cashback on deposits above ₹5000</div>
                        </div>
                    </div>
                </div>

                {/* Add Money Button */}
                <button
                    onClick={handleAddMoney}
                    disabled={!amount || parseFloat(amount) < 100}
                    className="w-full btn-primary py-4 text-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Add ₹{amount || '0'} to Wallet
                </button>

                {/* Security Info */}
                <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    <span>100% Secure Payment • SSL Encrypted</span>
                </div>
            </div>
        </div>
    )
}
