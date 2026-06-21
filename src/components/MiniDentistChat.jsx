import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, Send, Sparkles, User, Minus, X } from 'lucide-react'

export default function MiniDentistChat({ isOpen, onClose, messages, isTyping, onSendMessage }) {
  const [inputText, setInputText] = useState('')
  const messagesEndRef = useRef(null)

  const quickQueries = [
    { text: 'Treat sensitivity', keyword: 'sensitivity' },
    { text: 'How does whitening work?', keyword: 'whitening' },
    { text: 'Paste pricing details', keyword: 'price' }
  ]

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!inputText.trim()) return
    onSendMessage(inputText)
    setInputText('')
  }

  const handleSuggestionClick = (text) => {
    onSendMessage(text)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 40 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="fixed bottom-8 right-8 w-80 sm:w-96 h-[480px] z-[45] rounded-3xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/50 dark:border-white/10 shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="p-4 bg-slate-900 dark:bg-slate-950 text-white flex items-center justify-between border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center relative">
                <MessageSquare className="w-4 h-4 text-mint-accent" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-slate-900 animate-pulse" />
              </div>
              <div className="leading-none space-y-0.5">
                <h4 className="font-display font-black text-xs uppercase tracking-wider">Dr. ByteSmile</h4>
                <span className="text-[8px] font-bold text-mint-accent uppercase tracking-widest block">AI Clinical Advisor</span>
              </div>
            </div>

            <button 
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Minimize Chat"
            >
              <Minus className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/20 dark:bg-slate-950/20 flex flex-col">
            {messages.map((msg) => (
              <div 
                key={msg.id}
                className={`flex gap-2.5 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                <div className={`w-7 h-7 rounded-xl flex-shrink-0 flex items-center justify-center text-[10px] ${
                  msg.sender === 'user' 
                    ? 'bg-slate-100 dark:bg-slate-900 border border-slate-200/40 dark:border-white/5 text-slate-500 dark:text-slate-400' 
                    : 'bg-mint-accent/10 border border-mint-accent/20 text-mint-accent'
                }`}>
                  {msg.sender === 'user' ? <User className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
                </div>

                <div className={`p-3 rounded-2xl text-[11px] leading-relaxed shadow-sm ${
                  msg.sender === 'user'
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 rounded-tr-none'
                    : 'bg-white/80 dark:bg-slate-900/80 border border-slate-200/40 dark:border-white/5 text-slate-800 dark:text-slate-200 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2.5 max-w-[80%] mr-auto">
                <div className="w-7 h-7 rounded-xl bg-mint-accent/10 border border-mint-accent/20 flex items-center justify-center text-mint-accent">
                  <Sparkles className="w-3 h-3 animate-spin" />
                </div>
                <div className="p-3 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/40 dark:border-white/5 rounded-tl-none flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-mint-accent animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1 h-1 rounded-full bg-mint-accent animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1 h-1 rounded-full bg-mint-accent animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          <div className="px-4 py-2 bg-slate-50 dark:bg-slate-950/40 border-t border-slate-200/40 dark:border-white/5 flex flex-wrap gap-1.5 items-center">
            <span className="text-[9px] font-mono tracking-widest text-slate-400 uppercase mr-0.5">Ask:</span>
            {quickQueries.map((query, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(query.text)}
                className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-white/25 transition-all cursor-pointer"
              >
                {query.text}
              </button>
            ))}
          </div>

          {/* Input form */}
          <form onSubmit={handleSubmit} className="p-3 bg-white dark:bg-slate-950 flex gap-2 border-t border-slate-200/40 dark:border-white/5">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask Dr. ByteSmile..."
              className="flex-1 px-4 py-2.5 text-[11px] bg-slate-50 dark:bg-slate-900/30 border border-slate-200/40 dark:border-white/5 rounded-xl focus:outline-none focus:border-mint-accent text-slate-900 dark:text-white"
            />
            <button
              type="submit"
              className="p-2.5 rounded-xl bg-mint-accent text-white hover:bg-mint-accent/90 transition-all cursor-pointer flex items-center justify-center"
              aria-label="Send message"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
