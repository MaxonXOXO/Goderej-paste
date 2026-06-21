import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Smile, ShoppingCart, Menu, X, Sparkles, Sun, Moon, LogIn, LogOut, User } from 'lucide-react'

export default function Navbar({ 
  cartCount, 
  onCartClick, 
  onScanClick, 
  theme, 
  onThemeToggle, 
  user, 
  onLoginClick, 
  onLogout,
  onNavClick
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    setMobileMenuOpen(false)
    if (onNavClick) {
      onNavClick(id)
    } else {
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  const isDark = theme === 'dark'

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 flex justify-center transition-all duration-500 ease-in-out ${
      isScrolled ? 'p-4' : 'p-0'
    }`}>
      
      {/* Container - clean minimal glass panel */}
      <div className={`bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl flex items-center justify-between border-slate-200/40 dark:border-white/5 transition-all duration-500 ease-in-out ${
        isScrolled 
          ? 'w-full max-w-6xl rounded-full py-3 px-8 border shadow-md' 
          : 'w-full max-w-none rounded-none py-5 px-8 md:px-16 border-b'
      }`}>
        
        {/* Brand Logo */}
        <div 
          onClick={() => scrollToSection('root')} 
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-7 h-7 overflow-hidden transition-transform duration-200 flex items-center justify-center">
            <img src="/godrej-logo.png" alt="Godrej Logo" className="w-full h-full object-contain" />
          </div>
          <span className="font-display font-bold text-xs tracking-wider text-slate-900 dark:text-white uppercase">
            Godrej <span className="text-mint-accent font-black">SmartSmile</span>
          </span>
        </div>

        {/* Desktop Sitemap Menu Links */}
        <div className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => scrollToSection('root')} 
            className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors duration-200"
          >
            Science & Tech
          </button>
          <button 
            onClick={() => scrollToSection('advisor')} 
            className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors duration-200"
          >
            AI Lab
          </button>
          <button 
            onClick={() => scrollToSection('products')} 
            className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors duration-200"
          >
            Shop
          </button>
          <button 
            onClick={() => scrollToSection('dentist')} 
            className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors duration-200"
          >
            Virtual Dentist
          </button>
        </div>

        {/* Actions Segment */}
        <div className="hidden md:flex items-center gap-4">
          
          {/* Theme Toggle Button */}
          <button
            onClick={onThemeToggle}
            className="p-2 rounded-full border border-slate-200/40 dark:border-white/5 bg-slate-50/50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer"
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

          {/* Cart Trigger */}
          <button
            onClick={onCartClick}
            className="relative p-2 rounded-full border border-slate-200/40 dark:border-white/5 bg-slate-50/50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-mint-accent text-slate-950 font-black text-[9px] flex items-center justify-center"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* User Profile System */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-950/40 hover:bg-slate-100 dark:hover:bg-slate-900 cursor-pointer transition-all shadow-sm"
              >
                <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${user.avatar?.color || 'from-emerald-400 to-teal-500'} flex items-center justify-center text-xs shadow-inner`}>
                  {user.avatar?.emoji || '😊'}
                </div>
                <span className="text-xs font-bold text-slate-800 dark:text-white truncate max-w-[80px]">
                  {user.username}
                </span>
              </button>

              {/* Profile Dropdown */}
              {showProfileMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowProfileMenu(false)} />
                  <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-xl p-2 z-50 flex flex-col gap-1">
                    <div className="px-3 py-2 border-b border-slate-100 dark:border-white/5">
                      <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Bio-ID Profile</div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white truncate">{user.username}</div>
                      <div className="text-[10px] text-slate-500 truncate">{user.email || 'Guest formulation record'}</div>
                    </div>
                    <button
                      onClick={() => {
                        setShowProfileMenu(false)
                        onLogout()
                      }}
                      className="flex items-center gap-2 w-full px-3 py-2 text-xs font-bold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-xl transition-all text-left cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Revoke Credentials
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <button
              onClick={onLoginClick}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-gradient-accent text-white rounded-full hover:opacity-90 shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              Sign Up / Login
            </button>
          )}

        </div>

        {/* Mobile controls & toggle button */}
        <div className="flex md:hidden items-center gap-2">
          
          <button
            onClick={onThemeToggle}
            className="p-2 rounded-full border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-slate-950/40 text-slate-500 dark:text-slate-400 cursor-pointer"
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={onCartClick}
            className="relative p-2 rounded-full border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-slate-950/40 text-slate-500 dark:text-slate-400 cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-gradient-accent text-white font-extrabold text-[9px] flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full border border-slate-200 dark:border-white/5 text-slate-500 dark:text-slate-400 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

        </div>

      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-4 right-4 glass-panel border border-slate-200 dark:border-white/10 rounded-3xl p-6 shadow-xl flex flex-col gap-4 z-50"
          >
            <button onClick={() => scrollToSection('root')} className="text-left font-bold text-sm text-slate-800 dark:text-slate-200 hover:text-emerald-500">Science & Tech</button>
            <button onClick={() => scrollToSection('advisor')} className="text-left font-bold text-sm text-slate-800 dark:text-slate-200 hover:text-emerald-500">AI Lab</button>
            <button onClick={() => scrollToSection('products')} className="text-left font-bold text-sm text-slate-800 dark:text-slate-200 hover:text-emerald-500">Shop</button>
            <button onClick={() => scrollToSection('dentist')} className="text-left font-bold text-sm text-slate-800 dark:text-slate-200 hover:text-emerald-500">Virtual Dentist</button>
            
            <div className="pt-4 border-t border-slate-100 dark:border-white/5 flex flex-col gap-2">
              {user ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${user.avatar?.color || 'from-emerald-400 to-teal-500'} flex items-center justify-center text-sm`}>
                      {user.avatar?.emoji || '😊'}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">{user.username}</div>
                      <div className="text-[10px] text-slate-500 truncate max-w-[150px]">{user.email}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false)
                      onLogout()
                    }}
                    className="p-2 rounded-xl text-rose-500 hover:bg-rose-500/10 transition-all cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false)
                    onLoginClick()
                  }}
                  className="w-full py-2.5 rounded-xl bg-gradient-accent text-white font-bold text-xs uppercase tracking-wider text-center cursor-pointer"
                >
                  Sign Up / Login
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  )
}
