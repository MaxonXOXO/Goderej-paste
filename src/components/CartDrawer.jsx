import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Trash2, ShieldCheck, CreditCard, Loader2, Sparkles, Smile, Wallet, ArrowLeft, AlertCircle } from 'lucide-react'

export default function CartDrawer({ 
  isOpen, 
  onClose, 
  cartItems, 
  onRemoveItem, 
  onClearCart, 
  theme,
  user,
  onLoginClick
}) {
  const [checkingOut, setCheckingOut] = useState(false)
  const [checkoutStep, setCheckoutStep] = useState('') // 'payment', 'processing_payment', etc.
  const [success, setSuccess] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    cardName: '',
    upiId: ''
  })

  const isDark = theme === 'dark'
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * (item.quantity || 1)), 0)

  const handleCheckoutClick = () => {
    if (!user) {
      alert("⚠️ Verification Required: Please register or sign in to authorize custom clinical formulation compounding and place your order.")
      onLoginClick()
      return
    }
    setCheckingOut(true)
    setCheckoutStep('payment')
  }

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ''
    const parts = []

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }

    return parts.length > 0 ? parts.join(' ') : v
  }

  const formatExpiry = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`
    }
    return v
  }

  const handleInputChange = (field, val) => {
    let cleanVal = val
    if (field === 'cardNumber') {
      cleanVal = formatCardNumber(val).substring(0, 19)
    } else if (field === 'cardExpiry') {
      cleanVal = formatExpiry(val).substring(0, 5)
    } else if (field === 'cardCvv') {
      cleanVal = val.replace(/[^0-9]/g, '').substring(0, 3)
    }
    setPaymentData(prev => ({ ...prev, [field]: cleanVal }))
  }

  const handlePaymentSubmit = (e) => {
    e.preventDefault()
    if (paymentMethod === 'card') {
      if (paymentData.cardNumber.length < 19 || !paymentData.cardExpiry || paymentData.cardCvv.length < 3 || !paymentData.cardName) {
        alert("Please enter valid credit card credentials.")
        return
      }
    } else {
      if (!paymentData.upiId || !paymentData.upiId.includes('@')) {
        alert("Please enter a valid UPI ID (e.g. username@bank).")
        return
      }
    }
    
    // Trigger the compounding animations
    triggerCompoundingSteps()
  }

  const triggerCompoundingSteps = () => {
    setCheckoutStep('processing')
    
    const steps = [
      'Authorizing gateway token approval...',
      'Verifying user biometric scanner token...',
      'Deducting compounding lab fees...',
      'Opening digital ledger & pipeline channel...',
      'Transmitting ratio parameters to Godrej Lab...',
      'Locking ingredient compounding injectors...',
      'Synthesizing batch #SMILE-93A...',
      'Formulation batched & order finalized!'
    ]

    let currentStep = 0
    setCheckoutStep(steps[0])

    const interval = setInterval(() => {
      currentStep += 1
      if (currentStep < steps.length) {
        setCheckoutStep(steps[currentStep])
      } else {
        clearInterval(interval)
        setCheckingOut(false)
        setSuccess(true)
        onClearCart() // Clear the parent cart state
      }
    }, 1000)
  }

  const handleClose = () => {
    setSuccess(false)
    setCheckingOut(false)
    setCheckoutStep('')
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-50 cursor-pointer"
          />

          {/* Cart Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-[440px] bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-white/10 z-50 flex flex-col justify-between shadow-2xl overflow-hidden"
          >
            
            {/* Header */}
            <div className="p-5 border-b border-slate-100 dark:border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {checkingOut && checkoutStep === 'payment' ? (
                  <button 
                    onClick={() => setCheckoutStep('')}
                    className="p-1 rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 mr-1"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                ) : (
                  <Smile className="w-5 h-5 text-emerald-500 dark:text-cyan-400" />
                )}
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                  {checkingOut && checkoutStep === 'payment' ? "Secure Payment Gateway" : "Your Apothecary Cart"}
                </h3>
              </div>
              <button 
                onClick={handleClose}
                className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                aria-label="Close Cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              
              {/* Compounding steps animation */}
              {checkingOut && checkoutStep !== 'payment' && (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20">
                  <Loader2 className="w-10 h-10 text-emerald-500 dark:text-cyan-400 animate-spin" />
                  <div>
                    <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mb-1">Compounding Custom Formula</h4>
                    <p className="text-emerald-600 dark:text-cyan-300 font-mono text-[10.5px] max-w-xs h-10 mx-auto leading-relaxed">
                      {checkoutStep}
                    </p>
                  </div>
                </div>
              )}

              {/* Checkout Success */}
              {success && (
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)] animate-bounce">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-display font-extrabold text-xl text-slate-900 dark:text-white mb-1">Order Confirmed!</h4>
                    <p className="text-slate-500 dark:text-slate-400 text-xs max-w-xs mx-auto leading-relaxed mb-5">
                      Your custom formulation has been scheduled for synthesis at Godrej Lab. Expected delivery to your registered address within 2-3 business days.
                    </p>
                    <button 
                      onClick={handleClose}
                      className="py-2.5 px-6 rounded-full bg-gradient-accent text-white font-bold text-xs tracking-wider uppercase transition-all shadow-md cursor-pointer"
                    >
                      Back to Platform
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Fake Payment Screen */}
              {checkingOut && checkoutStep === 'payment' && (
                <motion.form 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  onSubmit={handlePaymentSubmit}
                  className="space-y-5"
                >
                  {/* Dynamic Card Mockup */}
                  {paymentMethod === 'card' && (
                    <div className="w-full aspect-[1.586/1] bg-gradient-to-br from-slate-900 to-slate-950 border border-white/10 rounded-2xl p-5 text-white flex flex-col justify-between shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
                      <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
                      
                      <div className="flex justify-between items-center z-10">
                        <span className="text-[10px] font-bold tracking-widest text-slate-400">GODREJ SECURE</span>
                        <div className="flex gap-1.5">
                          <div className="w-6 h-6 rounded-full bg-emerald-500/30 border border-emerald-500/50 flex items-center justify-center">
                            <span className="text-[6.5px] font-black text-emerald-400">G</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4 z-10">
                        {/* Card Number display */}
                        <div className="font-mono text-base tracking-widest text-emerald-300 dark:text-cyan-300">
                          {paymentData.cardNumber || '•••• •••• •••• ••••'}
                        </div>

                        <div className="flex justify-between items-center text-xs">
                          <div>
                            <span className="text-[8px] text-slate-500 block uppercase font-bold tracking-wider">Card Holder</span>
                            <span className="font-semibold tracking-wide truncate max-w-[150px] uppercase block">
                              {paymentData.cardName || 'YOUR FULL NAME'}
                            </span>
                          </div>
                          <div className="text-right">
                            <span className="text-[8px] text-slate-500 block uppercase font-bold tracking-wider">Expires</span>
                            <span className="font-semibold tracking-wide font-mono">
                              {paymentData.cardExpiry || 'MM/YY'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Payment Methods tabs */}
                  <div className="grid grid-cols-2 gap-2 bg-slate-50 dark:bg-slate-950 p-1 rounded-xl border border-slate-100 dark:border-white/5">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`py-2 text-[10.5px] font-bold rounded-lg transition-all cursor-pointer ${
                        paymentMethod === 'card' 
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                          : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
                      }`}
                    >
                      Credit/Debit Card
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('upi')}
                      className={`py-2 text-[10.5px] font-bold rounded-lg transition-all cursor-pointer ${
                        paymentMethod === 'upi' 
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                          : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
                      }`}
                    >
                      UPI / Net Banking
                    </button>
                  </div>

                  {paymentMethod === 'card' ? (
                    <div className="space-y-4">
                      <div>
                        <label className="text-[10px] font-black uppercase text-slate-500 block mb-1">Cardholder Name</label>
                        <input
                          type="text"
                          required
                          value={paymentData.cardName}
                          onChange={(e) => handleInputChange('cardName', e.target.value)}
                          placeholder="E.g. Rohan Sharma"
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl px-3 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 dark:focus:border-cyan-400"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-black uppercase text-slate-500 block mb-1">Card Number</label>
                        <input
                          type="text"
                          required
                          value={paymentData.cardNumber}
                          onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                          placeholder="4111 2222 3333 4444"
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl px-3 py-2.5 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 dark:focus:border-cyan-400"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] font-black uppercase text-slate-500 block mb-1">Expiry Date</label>
                          <input
                            type="text"
                            required
                            value={paymentData.cardExpiry}
                            onChange={(e) => handleInputChange('cardExpiry', e.target.value)}
                            placeholder="MM/YY"
                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl px-3 py-2.5 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 dark:focus:border-cyan-400"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-black uppercase text-slate-500 block mb-1">CVV</label>
                          <input
                            type="password"
                            required
                            value={paymentData.cardCvv}
                            onChange={(e) => handleInputChange('cardCvv', e.target.value)}
                            placeholder="•••"
                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl px-3 py-2.5 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 dark:focus:border-cyan-400"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div>
                        <label className="text-[10px] font-black uppercase text-slate-500 block mb-1">UPI Address (VPA)</label>
                        <input
                          type="text"
                          required
                          value={paymentData.upiId}
                          onChange={(e) => handleInputChange('upiId', e.target.value)}
                          placeholder="username@upi"
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl px-3 py-2.5 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 dark:focus:border-cyan-400"
                        />
                      </div>
                      <div className="text-[10px] text-slate-400 leading-relaxed bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-white/5 rounded-xl p-3">
                        UPI mandates 2-factor authentication. An instant notification request will be sent to your GooglePay, PhonePe, or BHIM app after confirmation.
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full mt-4 py-3 rounded-full bg-gradient-accent text-white font-bold text-xs tracking-wider uppercase transition-all shadow-md hover:shadow-lg cursor-pointer flex items-center justify-center gap-2"
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    Pay ₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </button>

                  <button
                    type="button"
                    onClick={() => setCheckoutStep('')}
                    className="w-full py-2.5 rounded-full border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer text-center"
                  >
                    Cancel & Return to Cart
                  </button>
                </motion.form>
              )}

              {/* Standard List View */}
              {!checkingOut && !success && (
                <>
                  {cartItems.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-16">
                      <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-white/5 text-slate-400 dark:text-slate-600 mb-4">
                        <Sparkles className="w-8 h-8" />
                      </div>
                      <h4 className="font-display font-bold text-sm text-slate-700 dark:text-slate-300 mb-1">Your cart is empty</h4>
                      <p className="text-slate-400 dark:text-slate-500 text-[11px] max-w-[200px]">
                        Scan your smile or explore our formulated product lineup to add elements to your daily system.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {cartItems.map((item) => (
                        <div 
                          key={item.id}
                          className="flex items-center gap-3 bg-slate-50/50 dark:bg-slate-900/30 border border-slate-200 dark:border-white/5 rounded-2xl p-3 relative group"
                        >
                          {/* Mini Custom SVG Tube Graphic */}
                          <div className="w-10 h-14 bg-slate-100 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-white/10 flex items-center justify-center flex-shrink-0 overflow-hidden">
                            {item.images && item.images[0] ? (
                              <img src={item.images[0]} alt={item.name} className="w-full h-full object-contain p-1" />
                            ) : item.image === 'custom-tube' ? (
                              <svg viewBox="0 0 40 80" className="w-5 h-10 drop-shadow-md">
                                <rect x="8" y="5" width="24" height="70" rx="2" fill={isDark ? "#1e293b" : "#ffffff"} stroke={isDark ? "#06b6d4" : "#10b981"} strokeWidth="1.2" />
                                <text x="20" y="45" fill={isDark ? "#ffffff" : "#0f172a"} fontSize="4.5" fontWeight="black" textAnchor="middle">AI CUSTOM</text>
                              </svg>
                            ) : (
                              <svg viewBox="0 0 40 80" className="w-5 h-10 text-emerald-500 dark:text-cyan-400">
                                <circle cx="20" cy="40" r="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
                                <circle cx="20" cy="40" r="3.5" fill="currentColor" opacity="0.5" />
                              </svg>
                            )}
                          </div>

                          {/* Item Details */}
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate mb-0.5">{item.name}</h4>
                            <div className="text-xs text-emerald-600 dark:text-cyan-400 font-bold">₹{item.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
                            <div className="text-[10px] text-slate-400 mt-1 font-semibold">Qty: {item.quantity || 1}</div>
                          </div>

                          {/* Delete Action */}
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="p-1.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/5 text-slate-400 hover:text-rose-500 hover:border-rose-300 dark:hover:text-rose-400 dark:hover:border-rose-500/30 transition-colors cursor-pointer"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

            </div>

            {/* Footer Summary & Checkout */}
            {!checkingOut && !success && cartItems.length > 0 && (
              <div className="p-5 border-t border-slate-100 dark:border-white/10 bg-slate-50/50 dark:bg-slate-950/80 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 dark:text-slate-400 font-bold">Subtotal</span>
                  <span className="font-display font-extrabold text-slate-900 dark:text-white text-base">₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex items-center gap-2 bg-white dark:bg-slate-900/60 border border-slate-200/50 dark:border-white/5 rounded-xl p-2.5 text-[9.5px] text-slate-500 dark:text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-mint-accent flex-shrink-0" />
                  Formulations compounding queue synced with clinical AI parameters.
                </div>
                
                <button
                  onClick={handleCheckoutClick}
                  className="w-full py-3 rounded-full bg-gradient-accent text-white font-bold text-xs tracking-wider uppercase transition-all shadow-md hover:shadow-lg cursor-pointer flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  Checkout Formulation Order
                </button>
              </div>
            )}

          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
