import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, User, Mail, Lock, ShieldCheck, Sparkles, Smile, Camera } from 'lucide-react'

// Preset avatars for profile setup
const PRESET_AVATARS = [
  { id: 'avatar-1', name: 'Bio-Optimizer', emoji: '🧬', color: 'from-emerald-400 to-teal-500' },
  { id: 'avatar-2', name: 'Cyber Smile', emoji: '🦷', color: 'from-cyan-400 to-blue-500' },
  { id: 'avatar-3', name: 'Nano-Aesthetic', emoji: '✨', color: 'from-purple-400 to-pink-500' },
  { id: 'avatar-4', name: 'Regular Human', emoji: '😊', color: 'from-amber-400 to-orange-500' }
]

export default function LoginModal({ isOpen, onClose, onLoginSuccess }) {
  const [isRegister, setIsRegister] = useState(false)
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [selectedAvatar, setSelectedAvatar] = useState(PRESET_AVATARS[0])
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  useEffect(() => {
    setUsername('')
    setEmail('')
    setPassword('')
    setError('')
    setSuccessMsg('')
  }, [isOpen, isRegister])

  const handleAuth = (e) => {
    e.preventDefault()
    setError('')
    setSuccessMsg('')

    if (!username || !password || (isRegister && !email)) {
      setError('Please fill in all mandatory fields.')
      return
    }

    const users = JSON.parse(localStorage.getItem('smilesmart_users') || '[]')

    if (isRegister) {
      const userExists = users.some(u => u.username.toLowerCase() === username.toLowerCase())
      if (userExists) {
        setError('Username already taken.')
        return
      }

      const newUser = {
        username,
        email,
        password,
        avatar: selectedAvatar
      }

      users.push(newUser)
      localStorage.setItem('smilesmart_users', JSON.stringify(users))
      setSuccessMsg('Bio-Profile registered successfully!')
      
      setTimeout(() => {
        onLoginSuccess(newUser)
        onClose()
      }, 1000)
    } else {
      const matchedUser = users.find(u => 
        (u.username.toLowerCase() === username.toLowerCase() || u.email?.toLowerCase() === username.toLowerCase()) && 
        u.password === password
      )

      if (!matchedUser) {
        if (username === 'test' && password === 'test') {
          const defaultUser = {
            username: 'Dr. TestSmile',
            email: 'test@godrej.com',
            avatar: PRESET_AVATARS[0]
          }
          setSuccessMsg('Acoustic auth bypass matched!')
          setTimeout(() => {
            onLoginSuccess(defaultUser)
            onClose()
          }, 1000)
          return
        }
        setError('Invalid username or password credentials.')
        return
      }

      setSuccessMsg('Secured bio-handshake verified!')
      setTimeout(() => {
        onLoginSuccess(matchedUser)
        onClose()
      }, 1000)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-md z-[100] cursor-pointer"
          />

          {/* Dialog Panel */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="fixed inset-0 m-auto w-full max-w-md h-fit max-h-[90vh] overflow-y-auto z-[100] p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-3xl shadow-2xl flex flex-col gap-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Smile className="w-5 h-5 text-mint-accent" />
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  {isRegister ? 'Register AI Bio-Profile' : 'Verify Smile Handshake'}
                </h3>
              </div>
              <button 
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Error/Success Feedbacks */}
            {error && (
              <div className="p-3 text-xs bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-500 font-semibold">
                {error}
              </div>
            )}
            {successMsg && (
              <div className="p-3 text-xs bg-mint-accent/10 border border-mint-accent/30 rounded-xl text-mint-accent font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                {successMsg}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleAuth} className="space-y-4">
              
              {/* Profile Avatar Selection (Register Mode Only) */}
              {isRegister && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <Camera className="w-3.5 h-3.5 text-mint-accent" />
                    Select Smile Persona Avatar
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {PRESET_AVATARS.map((avatar) => (
                      <button
                        key={avatar.id}
                        type="button"
                        onClick={() => setSelectedAvatar(avatar)}
                        className={`p-2 rounded-2xl border text-center flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                          selectedAvatar.id === avatar.id 
                            ? 'border-mint-accent bg-mint-accent/5 scale-105 shadow-sm' 
                            : 'border-slate-100 dark:border-white/5 bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-900'
                        }`}
                      >
                        <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${avatar.color} flex items-center justify-center text-lg shadow-inner`}>
                          {avatar.emoji}
                        </div>
                        <span className="text-[9px] font-bold text-slate-500 dark:text-slate-400 truncate w-full">
                          {avatar.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Username Input */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Username or Email</label>
                <div className="relative flex items-center">
                  <User className="absolute left-3 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-950/50 text-slate-900 dark:text-white border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-mint-accent"
                  />
                </div>
              </div>

              {/* Email Input (Register Only) */}
              {isRegister && (
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Email Address</label>
                  <div className="relative flex items-center">
                    <Mail className="absolute left-3 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-950/50 text-slate-900 dark:text-white border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-mint-accent"
                    />
                  </div>
                </div>
              )}

              {/* Password Input */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Security Password</label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-3 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-950/50 text-slate-900 dark:text-white border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-mint-accent"
                  />
                </div>
              </div>

              {/* Submit Trigger */}
              <button
                type="submit"
                className="w-full py-3 mt-2 rounded-xl bg-gradient-accent text-white font-bold text-sm tracking-wide uppercase shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" />
                {isRegister ? 'Confirm Registration' : 'Verify Handshake'}
              </button>
            </form>

            {/* Mode Switch Footer */}
            <div className="pt-4 border-t border-slate-100 dark:border-white/5 text-center text-xs">
              <span className="text-slate-400">
                {isRegister ? 'Already registered on database?' : 'First time using SmartSmile?'}
              </span>{' '}
              <button
                onClick={() => setIsRegister(!isRegister)}
                className="text-mint-accent hover:underline font-bold transition-all cursor-pointer"
              >
                {isRegister ? 'Verify Bio-Handshake' : 'Setup AI Bio-Profile'}
              </button>
            </div>

            {/* Quick Demo Credentials Tip */}
            <div className="text-[10px] text-slate-400 dark:text-slate-500 text-center leading-normal">
              Tip: Use demo bypass username <strong className="text-mint-accent font-bold">test</strong> and password <strong className="text-mint-accent font-bold">test</strong> for instant profile setup.
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
