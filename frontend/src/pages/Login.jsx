import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'

export default function Login() {
    const navigate = useNavigate()
    const [loginMethod, setLoginMethod] = useState('email') // 'email' or 'phone'
    const [phoneStep, setPhoneStep] = useState('phone') // 'phone' or 'otp'
    const [formData, setFormData] = useState({
        username: '',
        phone: '',
        countryCode: '+91',
        password: '',
        otp: '',
        rememberMe: false
    })
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const [otpSent, setOtpSent] = useState(false)
    const [countdown, setCountdown] = useState(0)

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }))
        setError('') // Clear error on input change
    }

    // Send OTP to phone number
    const handleSendOTP = async () => {
        if (!formData.phone) {
            setError('Please enter your phone number')
            return
        }

        setIsLoading(true)
        setError('')

        try {
            const phoneNumber = formData.countryCode + formData.phone
            await axios.post('/api/auth/send-otp', {
                phone: phoneNumber
            })

            setOtpSent(true)
            setPhoneStep('otp')
            setCountdown(60) // 60 seconds countdown

            // Start countdown timer
            const timer = setInterval(() => {
                setCountdown(prev => {
                    if (prev <= 1) {
                        clearInterval(timer)
                        return 0
                    }
                    return prev - 1
                })
            }, 1000)

        } catch (err) {
            setError(err.response?.data?.error || 'Failed to send OTP. Please try again.')
        } finally {
            setIsLoading(false)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        setError('')

        try {
            let response

            if (loginMethod === 'phone') {
                // Phone OTP login
                const phoneNumber = formData.countryCode + formData.phone
                response = await axios.post('/api/auth/verify-otp', {
                    phone: phoneNumber,
                    otp: formData.otp
                })
            } else {
                // Email/Username login with password
                response = await axios.post('/api/auth/login', {
                    username: formData.username,
                    password: formData.password
                })
            }

            // Store token and user data
            localStorage.setItem('token', response.data.token)
            localStorage.setItem('user', JSON.stringify(response.data.user))

            // Redirect to dashboard
            navigate('/dashboard')
        } catch (err) {
            setError(err.response?.data?.error || 'Login failed. Please check your credentials.')
        } finally {
            setIsLoading(false)
        }
    }

    const handleResendOTP = () => {
        setFormData(prev => ({ ...prev, otp: '' }))
        setPhoneStep('phone')
        setOtpSent(false)
        handleSendOTP()
    }

    const handleChangePhone = () => {
        setPhoneStep('phone')
        setOtpSent(false)
        setFormData(prev => ({ ...prev, otp: '' }))
    }

    return (
        <div className="min-h-screen w-full relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Gradient Orbs */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-cricket-green-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

                {/* Cricket Stadium Pattern */}
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                        backgroundSize: '40px 40px'
                    }}></div>
                </div>
            </div>

            {/* Main Content */}
            <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4">
                {/* Logo & Brand */}
                <div className="text-center mb-8 animate-float">
                    <div className="inline-flex items-center justify-center w-20 h-20 mb-4 rounded-full bg-gradient-to-br from-cricket-green-500 to-cricket-green-700 shadow-2xl shadow-cricket-green-500/50">
                        <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold font-poppins mb-2">
                        <span className="gradient-text">CricBet</span>
                    </h1>
                    <p className="text-gray-400 text-sm md:text-base font-medium">Live Cricket Betting Platform</p>
                </div>

                {/* Login Card */}
                <div className="w-full max-w-md">
                    <div className="glass rounded-2xl p-8 shadow-2xl">
                        {/* Welcome Text */}
                        <div className="text-center mb-6">
                            <h2 className="text-2xl md:text-3xl font-bold font-poppins mb-2">Welcome Back!</h2>
                            <p className="text-gray-400 text-sm">Sign in to start betting on live matches</p>
                        </div>

                        {/* Login Method Tabs */}
                        <div className="flex gap-2 mb-6">
                            <button
                                type="button"
                                onClick={() => {
                                    setLoginMethod('email')
                                    setError('')
                                }}
                                className={`flex-1 py-3 px-4 rounded-lg font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2 ${loginMethod === 'email'
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                    }`}
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                By email / ID
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setLoginMethod('phone')
                                    setError('')
                                    setPhoneStep('phone')
                                    setOtpSent(false)
                                }}
                                className={`flex-1 py-3 px-4 rounded-lg font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2 ${loginMethod === 'phone'
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                    }`}
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                </svg>
                                By phone
                            </button>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/50 text-red-400 text-sm">
                                {error}
                            </div>
                        )}

                        {/* Success Message for OTP */}
                        {otpSent && loginMethod === 'phone' && (
                            <div className="mb-6 p-4 rounded-lg bg-green-500/10 border border-green-500/50 text-green-400 text-sm">
                                OTP sent successfully to {formData.countryCode} {formData.phone}
                            </div>
                        )}

                        {/* Login Form */}
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Email/Username Field */}
                            {loginMethod === 'email' && (
                                <>
                                    <div className="space-y-2">
                                        <label htmlFor="username" className="block text-sm font-medium text-gray-300">
                                            E-mail or ID*
                                        </label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                </svg>
                                            </div>
                                            <input
                                                type="text"
                                                id="username"
                                                name="username"
                                                value={formData.username}
                                                onChange={handleChange}
                                                className="input-field pl-10"
                                                placeholder="Enter your email or username"
                                                required
                                            />
                                        </div>
                                    </div>

                                    {/* Password Field */}
                                    <div className="space-y-2">
                                        <label htmlFor="password" className="block text-sm font-medium text-gray-300">
                                            Password*
                                        </label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                                </svg>
                                            </div>
                                            <input
                                                type={showPassword ? 'text' : 'password'}
                                                id="password"
                                                name="password"
                                                value={formData.password}
                                                onChange={handleChange}
                                                className="input-field pl-10 pr-10"
                                                placeholder="Enter your password"
                                                required
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white transition-colors"
                                            >
                                                {showPassword ? (
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                                    </svg>
                                                ) : (
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                    </svg>
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* Phone Login */}
                            {loginMethod === 'phone' && (
                                <>
                                    {/* Phone Number Field */}
                                    <div className="space-y-2">
                                        <label htmlFor="phone" className="block text-sm font-medium text-gray-300">
                                            Your phone number*
                                        </label>
                                        <div className="relative">
                                            {/* Country Code Selector */}
                                            <div className="absolute inset-y-0 left-0 flex items-center">
                                                <select
                                                    name="countryCode"
                                                    value={formData.countryCode}
                                                    onChange={handleChange}
                                                    disabled={phoneStep === 'otp'}
                                                    className="h-full py-0 pl-3 pr-7 bg-transparent border-0 text-white focus:outline-none focus:ring-0 text-sm disabled:opacity-50"
                                                >
                                                    <option value="+91" className="bg-slate-800">🇮🇳 +91</option>
                                                    <option value="+1" className="bg-slate-800">🇺🇸 +1</option>
                                                    <option value="+44" className="bg-slate-800">🇬🇧 +44</option>
                                                    <option value="+61" className="bg-slate-800">🇦🇺 +61</option>
                                                    <option value="+971" className="bg-slate-800">🇦🇪 +971</option>
                                                </select>
                                                <div className="h-6 w-px bg-white/10 mx-2"></div>
                                            </div>
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                disabled={phoneStep === 'otp'}
                                                className="input-field pl-32 disabled:opacity-50 disabled:cursor-not-allowed"
                                                placeholder="81234 56789"
                                                required
                                            />
                                            {phoneStep === 'otp' && (
                                                <button
                                                    type="button"
                                                    onClick={handleChangePhone}
                                                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium"
                                                >
                                                    Change
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    {/* Send OTP Button */}
                                    {phoneStep === 'phone' && (
                                        <button
                                            type="button"
                                            onClick={handleSendOTP}
                                            disabled={isLoading || !formData.phone}
                                            className="w-full py-3 px-6 rounded-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-600/30 transition-all duration-300 hover:shadow-xl hover:shadow-blue-600/40 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {isLoading ? (
                                                <div className="flex items-center justify-center">
                                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                                    Sending OTP...
                                                </div>
                                            ) : (
                                                'Send OTP'
                                            )}
                                        </button>
                                    )}

                                    {/* OTP Input Field */}
                                    {phoneStep === 'otp' && (
                                        <div className="space-y-2">
                                            <label htmlFor="otp" className="block text-sm font-medium text-gray-300">
                                                Enter OTP*
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                                    </svg>
                                                </div>
                                                <input
                                                    type="text"
                                                    id="otp"
                                                    name="otp"
                                                    value={formData.otp}
                                                    onChange={handleChange}
                                                    className="input-field pl-10"
                                                    placeholder="Enter 6-digit OTP"
                                                    maxLength={6}
                                                    required
                                                />
                                            </div>
                                            <div className="flex items-center justify-between text-sm mt-2">
                                                <span className="text-gray-400">
                                                    {countdown > 0 ? (
                                                        <>Resend OTP in {countdown}s</>
                                                    ) : (
                                                        <button
                                                            type="button"
                                                            onClick={handleResendOTP}
                                                            className="text-blue-400 hover:text-blue-300 font-medium"
                                                        >
                                                            Resend OTP
                                                        </button>
                                                    )}
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}

                            {/* Remember Me & Forgot Password (Email login only) */}
                            {loginMethod === 'email' && (
                                <div className="flex items-center justify-between">
                                    <label className="flex items-center cursor-pointer group">
                                        <input
                                            type="checkbox"
                                            name="rememberMe"
                                            checked={formData.rememberMe}
                                            onChange={handleChange}
                                            className="w-4 h-4 rounded border-gray-600 bg-white/5 text-cricket-green-500 focus:ring-2 focus:ring-cricket-green-500 focus:ring-offset-0 cursor-pointer"
                                        />
                                        <span className="ml-2 text-sm text-gray-300 group-hover:text-white transition-colors">Remember me</span>
                                    </label>
                                    <a href="#" className="text-sm text-blue-400 hover:text-blue-300 transition-colors font-medium">
                                        Forgot your password?
                                    </a>
                                </div>
                            )}

                            {/* Login Button */}
                            {(loginMethod === 'email' || phoneStep === 'otp') && (
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full py-3 px-6 rounded-lg font-semibold text-white bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-lg shadow-green-600/30 transition-all duration-300 hover:shadow-xl hover:shadow-green-600/40 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? (
                                        <div className="flex items-center justify-center">
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                            Signing in...
                                        </div>
                                    ) : (
                                        'LOG IN'
                                    )}
                                </button>
                            )}
                        </form>

                        {/* Divider */}
                        <div className="relative my-8">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-white/10"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-4 bg-slate-800/50 text-gray-400">You can log in to your account via:</span>
                            </div>
                        </div>

                        {/* Social Login */}
                        <div className="grid grid-cols-3 gap-3">
                            <button className="glass-dark py-3 px-4 rounded-lg flex items-center justify-center space-x-2 hover:bg-white/10 transition-all duration-300 group">
                                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                </svg>
                                <span className="text-xs font-medium group-hover:text-white transition-colors">Google</span>
                            </button>
                            <button className="glass-dark py-3 px-4 rounded-lg flex items-center justify-center space-x-2 hover:bg-white/10 transition-all duration-300 group">
                                <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                                </svg>
                                <span className="text-xs font-medium group-hover:text-white transition-colors">Telegram</span>
                            </button>
                            <button className="glass-dark py-3 px-4 rounded-lg flex items-center justify-center space-x-2 hover:bg-white/10 transition-all duration-300 group">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                                <span className="text-xs font-medium group-hover:text-white transition-colors">X</span>
                            </button>
                        </div>

                        {/* Apple ID */}
                        <div className="mt-3">
                            <button className="w-full glass-dark py-3 px-4 rounded-lg flex items-center justify-center space-x-2 hover:bg-white/10 transition-all duration-300 group">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                                </svg>
                                <span className="text-sm font-medium group-hover:text-white transition-colors">Apple ID</span>
                            </button>
                        </div>

                        {/* Sign Up Link */}
                        <div className="mt-8 text-center">
                            <p className="text-gray-400 text-sm">
                                Don't have an account?{' '}
                                <Link to="/signup" className="text-cricket-green-400 hover:text-cricket-green-300 font-semibold transition-colors">
                                    Sign Up Now
                                </Link>
                            </p>
                        </div>
                    </div>

                    {/* Features */}
                    <div className="mt-8 grid grid-cols-3 gap-4 text-center">
                        <div className="glass-dark rounded-lg p-4 hover:bg-white/10 transition-all duration-300">
                            <div className="text-2xl mb-1">🏏</div>
                            <p className="text-xs text-gray-400">Live Matches</p>
                        </div>
                        <div className="glass-dark rounded-lg p-4 hover:bg-white/10 transition-all duration-300">
                            <div className="text-2xl mb-1">⚡</div>
                            <p className="text-xs text-gray-400">Instant Bets</p>
                        </div>
                        <div className="glass-dark rounded-lg p-4 hover:bg-white/10 transition-all duration-300">
                            <div className="text-2xl mb-1">💰</div>
                            <p className="text-xs text-gray-400">Big Wins</p>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-12 text-center text-gray-500 text-xs">
                    <p>© 2026 CricBet. All rights reserved.</p>
                    <p className="mt-2">
                        <a href="#" className="hover:text-cricket-green-400 transition-colors">Terms</a>
                        {' • '}
                        <a href="#" className="hover:text-cricket-green-400 transition-colors">Privacy</a>
                        {' • '}
                        <a href="#" className="hover:text-cricket-green-400 transition-colors">Responsible Gaming</a>
                    </p>
                </div>
            </div>
        </div>
    )
}
