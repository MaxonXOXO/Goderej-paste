import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, Send, Sparkles, User, Award } from 'lucide-react'

// Keywords dictionary for simulated AI clinical replies
const CLINICAL_REPLIES = {
  hello: "Greetings! I am Dr. ByteSmile, your virtual dental advisor. How can I help you optimize your oral diagnostics today?",
  hi: "Greetings! I am Dr. ByteSmile, your virtual dental advisor. How can I help you optimize your oral diagnostics today?",
  whitening: "For active discoloration extraction, our Whitening Catalyst gel uses slow-release active oxygen. It is designed to dissolve surface micro-stains without stripping your enamel matrix.",
  sensitivity: "Enamel dentin exposure causes nerve pathways to trigger. I recommend our Daily Active Shield or a Custom formulation like #SMILE-93A, containing 10% nano-hydroxyapatite to crystallize and plug exposed tubules.",
  gum: "Bleeding gums suggest microbiome anaerobic bacteria accumulation. Our Gum Bio-Therapy paste is formulated with CoQ10 lipid enzymes to restore tissue adhesion and target harmful bacteria.",
  brush: "The Sonic Bio-Brush includes high-frequency optical sensors. It maps enamel reflectivity and updates your diagnostic report in real time, making formulation batch updates possible.",
  price: "Our custom formulations are compounded individually for ₹95. Pre-formulated daily tubes start at ₹79. Subscriptions include free shipping.",
  default: "I have registered your clinical request. To give you precise feedback, I suggest uploading a smile photo to our AI Formulation Scan Lab above to receive a full enamel mineral density report."
}

export default function VirtualDentist({ 
  theme, 
  messages: propsMessages, 
  isTyping: propsIsTyping, 
  onSendMessage,
  ollamaStatus = 'offline',
  ollamaModel = null 
}) {
  const [localMessages, setLocalMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Greetings! I am Dr. ByteSmile. I have scanned your active biometric parameters. Ask me any questions regarding sensitivity, whitening, gum restoration, or custom batch pricing.'
    }
  ])
  const [localIsTyping, setLocalIsTyping] = useState(false)

  const messages = propsMessages !== undefined ? propsMessages : localMessages
  const isTyping = propsIsTyping !== undefined ? propsIsTyping : localIsTyping

  const [inputText, setInputText] = useState('')
  const messagesEndRef = useRef(null)

  const isDark = theme === 'dark'

  const quickQueries = [
    { text: 'Treat sensitivity', keyword: 'sensitivity' },
    { text: 'How does whitening work?', keyword: 'whitening' },
    { text: 'Paste pricing details', keyword: 'price' }
  ]

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const handleSendMessage = (textToSend) => {
    if (!textToSend.trim()) return

    if (onSendMessage) {
      onSendMessage(textToSend)
      setInputText('')
      return
    }

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: textToSend
    }

    setLocalMessages((prev) => [...prev, userMsg])
    setInputText('')
    setLocalIsTyping(true)

    const cleanedText = textToSend.toLowerCase()
    let matchedReply = CLINICAL_REPLIES.default

    if (cleanedText.includes('whitening') || cleanedText.includes('white')) {
      matchedReply = CLINICAL_REPLIES.whitening
    } else if (cleanedText.includes('sensitivity') || cleanedText.includes('pain') || cleanedText.includes('cold')) {
      matchedReply = CLINICAL_REPLIES.sensitivity
    } else if (cleanedText.includes('gum') || cleanedText.includes('bleeding')) {
      matchedReply = CLINICAL_REPLIES.gum
    } else if (cleanedText.includes('brush') || cleanedText.includes('sonic')) {
      matchedReply = CLINICAL_REPLIES.brush
    } else if (cleanedText.includes('price') || cleanedText.includes('cost') || cleanedText.includes('subscribe')) {
      matchedReply = CLINICAL_REPLIES.price
    } else if (cleanedText.includes('hello') || cleanedText.includes('hi')) {
      matchedReply = CLINICAL_REPLIES.hello
    }

    setTimeout(() => {
      setLocalIsTyping(false)
      setLocalMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: matchedReply
        }
      ])
    }, 1200)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    handleSendMessage(inputText)
  }

  return (
    <section id="dentist" className="relative w-full py-28 bg-theme-main transition-colors duration-500">
      
      {/* Glow overlays */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full radial-glow pointer-events-none opacity-40" />

      <div className="container mx-auto px-6 sm:px-12 lg:px-20 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-20">
          <div className="lg:col-span-8 space-y-4">
            <div className="text-xs font-mono tracking-widest text-slate-400 uppercase">
              Holographic Consultation
            </div>
            <h2 className="section-heading text-slate-900 dark:text-white">
              Consult Dr. ByteSmile
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-light">
              Receive guidance on customized ingredients, microbiome balancing, enamel care, and product subscriptions.
            </p>
          </div>
        </div>

        {/* Premium Asymmetrical Chat Console Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Doctor Profile Badge Card (Rounded-[2.5rem]) */}
          <div className="lg:col-span-4 bg-slate-900 dark:bg-slate-950 text-white p-8 rounded-[2.5rem] flex flex-col justify-between relative overflow-hidden min-h-[350px]">
            
            <div className="absolute top-0 right-0 w-[200px] h-[200px] rounded-full bg-mint-accent/10 blur-2xl pointer-events-none" />

            <div className="space-y-6 relative z-10">
              {ollamaStatus === 'online' ? (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-[9px] font-bold uppercase tracking-wider text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Ollama Connected
                </div>
              ) : ollamaStatus === 'checking' ? (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-[9px] font-bold uppercase tracking-wider text-blue-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                  Linking Local LLM...
                </div>
              ) : (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[9px] font-bold uppercase tracking-wider text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                  Local simulated model
                </div>
              )}

              <div className="space-y-4">
                <div className="w-16 h-16 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center relative">
                  <MessageSquare className="w-6 h-6 text-mint-accent" />
                  <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-slate-900 ${
                    ollamaStatus === 'online' ? 'bg-emerald-500 animate-ping' : ''
                  }`} />
                  <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-slate-900 ${
                    ollamaStatus === 'online' ? 'bg-emerald-500' : 'bg-amber-500'
                  }`} />
                </div>

                <div className="space-y-1">
                  <h3 className="font-display font-bold text-xl tracking-wide">Dr. ByteSmile</h3>
                  <span className="text-[10px] font-bold text-mint-accent uppercase tracking-widest block">Clinical AI Diagnostics</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 relative z-10 pt-8 border-t border-white/5">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-light">
                <Award className="w-4 h-4 text-mint-accent" />
                <span>
                  {ollamaStatus === 'online' && ollamaModel 
                    ? `Ollama: ${ollamaModel}` 
                    : "Godrej Diagnostic Lab V3"}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                {ollamaStatus === 'online'
                  ? `Powered by your local LLM engine (${ollamaModel}). Responses are generated in real-time.`
                  : "This simulated virtual dentist provides bio-ingredient advice based on real-time diagnostic database mappings."
                }
              </p>
            </div>

          </div>

          {/* Right Column: Chat Screen (Rounded-[2.5rem]) */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-950/40 border border-slate-200/40 dark:border-white/5 rounded-[2.5rem] flex flex-col h-[520px] overflow-hidden shadow-sm">
            
            {/* Message Feed */}
            <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50/10 dark:bg-slate-900/5">
              {messages.map((msg) => (
                <div 
                  key={msg.id}
                  className={`flex gap-4 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
                >
                  <div className={`w-8 h-8 rounded-2xl flex-shrink-0 flex items-center justify-center text-xs ${
                    msg.sender === 'user' 
                      ? 'bg-slate-100 dark:bg-slate-900 border border-slate-200/40 dark:border-white/5 text-slate-500 dark:text-slate-400' 
                      : 'bg-mint-accent/10 border border-mint-accent/20 text-mint-accent'
                  }`}>
                    {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                  </div>

                  <div className={`p-4 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 rounded-tr-none'
                      : 'bg-slate-100/60 dark:bg-slate-900/60 border border-slate-200/40 dark:border-white/5 text-slate-800 dark:text-slate-200 rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-4 max-w-[80%] mr-auto">
                  <div className="w-8 h-8 rounded-2xl bg-mint-accent/10 border border-mint-accent/20 flex items-center justify-center text-mint-accent">
                    <Sparkles className="w-3.5 h-3.5 animate-spin" />
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-100/60 dark:bg-slate-900/60 border border-slate-200/40 dark:border-white/5 rounded-tl-none flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-mint-accent animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-mint-accent animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-mint-accent animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick suggestions row */}
            <div className="px-8 py-3 bg-slate-50/50 dark:bg-slate-950/20 border-t border-slate-200/40 dark:border-white/5 flex flex-wrap gap-2.5 items-center">
              <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mr-1">Suggestions:</span>
              {quickQueries.map((query, index) => (
                <button
                  key={index}
                  onClick={() => handleSendMessage(query.text)}
                  className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-white/25 transition-all cursor-pointer"
                >
                  {query.text}
                </button>
              ))}
            </div>

            {/* Chat Submit Form */}
            <form onSubmit={handleSubmit} className="p-4 bg-white dark:bg-slate-950 flex gap-3 border-t border-slate-200/40 dark:border-white/5">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask about ingredients, sensitivity, whitening, custom formulas..."
                className="flex-1 px-5 py-3 text-xs bg-slate-50 dark:bg-slate-900/30 border border-slate-200/40 dark:border-white/5 rounded-xl focus:outline-none focus:border-slate-400 dark:focus:border-white/20 text-slate-900 dark:text-white"
              />
              <button
                type="submit"
                className="p-3 rounded-xl bg-mint-accent text-white hover:bg-mint-accent/90 transition-all cursor-pointer flex items-center justify-center"
                aria-label="Send Message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>

        </div>

      </div>
    </section>
  )
}
