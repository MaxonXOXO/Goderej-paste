import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare } from 'lucide-react'
import Navbar from './components/Navbar'
import HeroAndTimeline from './components/HeroAndTimeline'
import AIAdvisor from './components/AIAdvisor'
import ProductShowcase from './components/ProductShowcase'
import VirtualDentist from './components/VirtualDentist'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import LoginModal from './components/LoginModal'
import ProductDetail from './components/ProductDetail'
import CustomerReviews from './components/CustomerReviews'
import MiniDentistChat from './components/MiniDentistChat'

// Keywords dictionary for simulated AI clinical replies (synced with App level)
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

function App() {
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  
  // Theme state: defaults to light mode
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('smilesmart_theme') || 'light'
  })

  // User Profile state
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('smilesmart_currentUser')
    return savedUser ? JSON.parse(savedUser) : null
  })

  // Login Modal State
  const [isLoginOpen, setIsLoginOpen] = useState(false)

  // Selected Product Detail view state
  const [selectedProduct, setSelectedProduct] = useState(null)

  // Toggle html dark class whenever theme shifts
  useEffect(() => {
    const root = window.document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem('smilesmart_theme', theme)
  }, [theme])

  const handleThemeToggle = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const handleLoginSuccess = (userData) => {
    setUser(userData)
    localStorage.setItem('smilesmart_currentUser', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('smilesmart_currentUser')
  }

  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id)
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
        )
      }
      return [...prevCart, { ...product, quantity: 1 }]
    })
    setIsCartOpen(true) // Open cart drawer on addition
  }

  const handleRemoveFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId))
  }

  const handleClearCart = () => {
    setCart([])
  }

  const [showShopOnly, setShowShopOnly] = useState(false)
  const [scrollPosition, setScrollPosition] = useState(0)

  const handleScrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleNavClick = (id) => {
    setSelectedProduct(null)
    if (id === 'products') {
      setShowShopOnly(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      setShowShopOnly(false)
      setTimeout(() => {
        handleScrollToSection(id)
      }, 100)
    }
  }

  const handleProductClick = (product) => {
    setScrollPosition(window.scrollY)
    setSelectedProduct(product)
  }

  const handleBackFromDetail = () => {
    setSelectedProduct(null)
    setTimeout(() => {
      window.scrollTo({ top: scrollPosition, behavior: 'auto' })
    }, 50)
  }

  // Unified Chat states for synchronized Dr. ByteSmile experience
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Greetings! I am Dr. ByteSmile. I have scanned your active biometric parameters. Ask me any questions regarding sensitivity, whitening, gum restoration, or custom batch pricing.'
    }
  ])
  const [isTyping, setIsTyping] = useState(false)
  const [isMiniChatOpen, setIsMiniChatOpen] = useState(false)

  // Toggle this flag to true to enable local Ollama LLM integration
  const USE_LOCAL_LLM = false

  // Ollama integration states
  const [ollamaStatus, setOllamaStatus] = useState('offline') // 'offline' | 'checking' | 'online'
  const [ollamaModel, setOllamaModel] = useState(null)

  useEffect(() => {
    if (!USE_LOCAL_LLM) {
      setOllamaStatus('offline')
      return
    }
    const checkOllama = async () => {
      setOllamaStatus('checking')
      try {
        const res = await fetch('http://localhost:11434/api/tags')
        if (res.ok) {
          const data = await res.json()
          if (data.models && data.models.length > 0) {
            // Find user's model or default to first available
            const preferred = data.models.find(m => m.name.toLowerCase().includes('3.5') || m.name.toLowerCase().includes('phi'))
            const modelToUse = preferred ? preferred.name : data.models[0].name
            setOllamaModel(modelToUse)
            setOllamaStatus('online')
            console.log("Ollama LLM detected. Active model:", modelToUse)
          } else {
            setOllamaModel('phi3.5')
            setOllamaStatus('online')
          }
        } else {
          setOllamaStatus('offline')
        }
      } catch (err) {
        setOllamaStatus('offline')
        console.log("Local Ollama engine offline. Using simulated clinical replies.")
      }
    }
    checkOllama()
  }, [])

  const handleSendMessage = async (textToSend) => {
    if (!textToSend.trim()) return

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: textToSend
    }

    setMessages((prev) => [...prev, userMsg])
    setIsTyping(true)

    // Attempt generation through local Ollama model if enabled and online
    if (USE_LOCAL_LLM && ollamaStatus === 'online') {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 4500)

      try {
        const simplifiedPrompt = `You are Dr. ByteSmile, a virtual dental advisor. Give a professional, clinical response (1-2 sentences) to this question: "${textToSend}"`
        const response = await fetch('http://localhost:11434/api/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            model: ollamaModel || 'phi3.5',
            prompt: simplifiedPrompt,
            stream: false
          })
        })

        clearTimeout(timeoutId)

        if (response.ok) {
          const data = await response.json()
          console.log("Ollama raw response:", data)
          const replyText = (data.response || data.message?.content || "").trim()

          if (replyText) {
            setIsTyping(false)
            setMessages((prev) => [
              ...prev,
              {
                id: Date.now() + 1,
                sender: 'bot',
                text: replyText
              }
            ])
            return
          } else {
            console.warn("Ollama returned an empty response. Falling back to simulated replies.")
          }
        }
      } catch (err) {
        clearTimeout(timeoutId)
        if (err.name === 'AbortError') {
          console.warn("Ollama generation timed out (limit: 4.5s). Falling back to simulated response.")
        } else {
          console.warn("Ollama request failed, falling back to simulated clinic response.", err)
        }
      }
    }

    // Fallback: Local simulated dictionary response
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
      setIsTyping(false)
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: matchedReply
        }
      ])
    }, 1200)
  }

  // Doctor section visibility tracking for seamless floating bubble transition
  const [isDentistVisible, setIsDentistVisible] = useState(false)

  useEffect(() => {
    if (selectedProduct || showShopOnly) {
      setIsDentistVisible(true) // Hide the bubble/chat in detail or shop screens
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsDentistVisible(entry.isIntersecting)
      },
      {
        root: null,
        rootMargin: '-5% 0px -5% 0px',
        threshold: 0.05
      }
    )

    const target = document.getElementById('dentist')
    if (target) {
      observer.observe(target)
    }

    return () => {
      if (target) {
        observer.unobserve(target)
      }
    }
  }, [selectedProduct, showShopOnly])

  const totalCartItems = cart.reduce((acc, item) => acc + (item.quantity || 1), 0)

  return (
    <div className="relative min-h-screen bg-theme-main text-slate-900 dark:text-slate-100 transition-colors duration-400 selection:bg-mint-accent selection:text-white">
      
      {/* Sticky pill Navigation with auth states & theme switch triggers */}
      <Navbar 
        cartCount={totalCartItems} 
        onCartClick={() => setIsCartOpen(true)} 
        onScanClick={() => handleNavClick('advisor')} 
        theme={theme}
        onThemeToggle={handleThemeToggle}
        user={user}
        onLoginClick={() => setIsLoginOpen(true)}
        onLogout={handleLogout}
        onNavClick={handleNavClick}
      />

      {selectedProduct ? (
        <ProductDetail 
          product={selectedProduct} 
          onBack={handleBackFromDetail} 
          onAddToCart={handleAddToCart} 
          theme={theme} 
        />
      ) : showShopOnly ? (
        <ProductShowcase 
          onAddToCart={handleAddToCart} 
          cartItems={cart} 
          theme={theme}
          onProductClick={handleProductClick}
          isShopOnly={true}
          onBackToHome={() => {
            setShowShopOnly(false)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        />
      ) : (
        <>
          {/* Hero & Interactive Scroll Timeline */}
          <HeroAndTimeline 
            onFindPasteClick={() => handleScrollToSection('advisor')}
            onShopClick={() => handleNavClick('products')}
            theme={theme}
          />

          {/* Interactive AI Diagnosing Scan Lab */}
          <AIAdvisor 
            onAddToCart={handleAddToCart} 
            theme={theme}
            onProductClick={handleProductClick}
          />

          {/* Product Showcase */}
          <ProductShowcase 
            onAddToCart={handleAddToCart} 
            cartItems={cart} 
            theme={theme}
            onProductClick={handleProductClick}
            isShopOnly={false}
          />

          {/* Landing page reviews grid */}
          <CustomerReviews 
            theme={theme}
          />

          {/* Interactive AI Dentist chat client */}
          <VirtualDentist 
            theme={theme}
            messages={messages}
            isTyping={isTyping}
            onSendMessage={handleSendMessage}
            ollamaStatus={ollamaStatus}
            ollamaModel={ollamaModel}
          />
        </>
      )}

      {/* Modern credits footer */}
      <Footer onNavClick={handleNavClick} theme={theme} />

      {/* Neumorphic Cart Drawer Panel */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        theme={theme}
        user={user}
        onLoginClick={() => {
          setIsCartOpen(false)
          setIsLoginOpen(true)
        }}
      />

      {/* Authentication and Profile Setup Modal */}
      <LoginModal 
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Floating Doctor Consultation Bubble */}
      <AnimatePresence>
        {!showShopOnly && !selectedProduct && !isDentistVisible && !isMiniChatOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            onClick={() => setIsMiniChatOpen(true)}
            className="fixed bottom-8 right-8 z-[45] flex items-center gap-3 p-2 pr-5 rounded-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/50 dark:border-white/10 shadow-2xl hover:shadow-[0_15px_45px_rgba(0,181,137,0.25)] hover:border-mint-accent/40 hover:scale-105 cursor-pointer transition-all duration-300 group"
          >
            <div className="relative w-10 h-10 rounded-full bg-slate-900 dark:bg-white flex items-center justify-center text-white dark:text-slate-950 shadow-inner group-hover:bg-mint-accent group-hover:text-white transition-colors duration-300">
              <MessageSquare className="w-4 h-4" />
              <span className={`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-slate-900 ${
                ollamaStatus === 'online' ? 'bg-emerald-500 animate-pulse' : 'bg-mint-accent'
              }`} />
            </div>
            <div className="flex flex-col items-start leading-none gap-1">
              <span className="font-display font-black text-[9px] uppercase tracking-wider text-slate-800 dark:text-slate-200">
                Dr. ByteSmile
              </span>
              <span className="text-[7.5px] font-bold text-mint-accent uppercase tracking-widest">
                {ollamaStatus === 'online' ? 'Local LLM Active' : 'AI Consultation'}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Doctor Mini Chat Window */}
      <MiniDentistChat 
        isOpen={isMiniChatOpen && !isDentistVisible && !showShopOnly && !selectedProduct}
        onClose={() => setIsMiniChatOpen(false)}
        messages={messages}
        isTyping={isTyping}
        onSendMessage={handleSendMessage}
        ollamaStatus={ollamaStatus}
      />

    </div>
  )
}

export default App
