import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Shield, Flame, Activity, ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react'

export default function HeroAndTimeline({ onFindPasteClick, onShopClick }) {
  
  const heroImages = [
    '/products/headers/309c31fd-3274-42d7-af9c-ad7dcc90ad38.jfif',
    '/products/headers/WhatsApp Image 2026-06-21 at 9.10.56 PM.jpeg',
    '/products/headers/WhatsApp Image 2026-06-21 at 9.26.41 PM.jpeg',
    '/products/headers/WhatsApp Image 2026-06-21 at 9.26.47 PM.jpeg'
  ]
  const [currentSlide, setCurrentSlide] = useState(0)
  const [activeMediaTab, setActiveMediaTab] = useState('gallery') // 'gallery' | 'video'

  useEffect(() => {
    if (activeMediaTab !== 'gallery') return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [activeMediaTab])

  const timelineFeatures = [
    {
      id: 'feature-1',
      title: 'Advanced Whitening',
      desc: 'Formulated with active nano-hydroxyapatite complexes to safely extract surface micro-stains without degrading enamel structure.',
      icon: <Sparkles className="w-5.5 h-5.5 text-mint-accent" />,
      badge: 'Scientific nHAp'
    },
    {
      id: 'feature-2',
      title: 'Sensitivity Protection',
      desc: 'Binds with exposed dentin tubules, creating a protective mineral layer to block hot/cold thermal triggers.',
      icon: <Shield className="w-5.5 h-5.5 text-mint-accent" />,
      badge: 'Dentin Seal'
    },
    {
      id: 'feature-3',
      title: 'Active Oxygen Freshness',
      desc: 'Slow-release oxygen compounds eliminate anaerobic bacteria in deep pockets for continuous all-day fresh breath.',
      icon: <Flame className="w-5.5 h-5.5 text-mint-accent" />,
      badge: 'Active Oxygen'
    },
    {
      id: 'feature-4',
      title: 'AI Personalized Recommendations',
      desc: 'Formulation dynamically adjusts based on dental metrics uploaded through our biometric camera analyzer.',
      icon: <Activity className="w-5.5 h-5.5 text-mint-accent" />,
      badge: 'Biometric AI'
    }
  ]

  const handleScrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="relative w-full bg-theme-main transition-colors duration-500 overflow-hidden">
      
      {/* Subtle light glow backdrops */}
      <div className="absolute top-1/6 left-1/3 w-[600px] h-[600px] rounded-full radial-glow opacity-50 pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full radial-glow-blue opacity-40 pointer-events-none" />

      {/* 1. HERO SECTION (Clean, minimal, animated intro) */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 sm:px-12 lg:px-20 pt-28 pb-16 z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
          
          {/* Left Column: Hero Copy */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 text-left z-20"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-mint-accent/20 bg-mint-accent/5 text-mint-accent text-[9px] font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              Compounded Biometrics
            </div>

            <h1 className="hero-heading text-slate-900 dark:text-white">
              A <span className="text-mint-accent">Smarter</span><br />
              <span className="font-light italic text-slate-500 dark:text-slate-400">Smile</span> Starts<br />
              Here.
            </h1>

            <p className="editorial-body text-slate-500 dark:text-slate-400 max-w-lg leading-relaxed">
              Experience customized biomimetic therapeutics. Unlock laboratory compounds configured dynamically by oral diagnostics to match your enamel signature.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={onFindPasteClick}
                className="editorial-btn editorial-btn-primary flex items-center gap-2"
              >
                Configure My Formula
              </button>
              <button
                onClick={onShopClick}
                className="editorial-btn editorial-btn-secondary"
              >
                Explore Lineup
              </button>
            </div>
          </motion.div>

          {/* Right Column: Hero Media Frame */}
          <div className="lg:col-span-5 relative w-full flex flex-col items-center justify-center min-h-[400px] lg:min-h-[550px] gap-4">
            
            {/* Media Selector Tabs */}
            <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200/40 dark:border-white/5 rounded-full z-20 text-[9px] font-bold tracking-wider uppercase">
              <button 
                onClick={() => setActiveMediaTab('gallery')}
                className={`px-4 py-1.5 rounded-full transition-all cursor-pointer ${
                  activeMediaTab === 'gallery' 
                    ? 'bg-white dark:bg-slate-800 text-mint-accent shadow-sm' 
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Diagnostic Gallery
              </button>
              <button 
                onClick={() => setActiveMediaTab('video')}
                className={`px-4 py-1.5 rounded-full transition-all cursor-pointer ${
                  activeMediaTab === 'video' 
                    ? 'bg-white dark:bg-slate-800 text-mint-accent shadow-sm' 
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Production Reel
              </button>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
              className="w-full max-w-md aspect-[4/5] rounded-[2rem] overflow-hidden border border-slate-200/40 dark:border-white/5 shadow-xl relative z-10 bg-slate-950"
            >
              {activeMediaTab === 'video' ? (
                <video
                  src="/hero-video.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-700"
                />
              ) : (
                <div className="relative w-full h-full group">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentSlide}
                      src={heroImages[currentSlide]}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.6, ease: 'easeInOut' }}
                      className="w-full h-full object-cover"
                      alt={`Godrej SmartSmile Hero Slide ${currentSlide + 1}`}
                    />
                  </AnimatePresence>

                  {/* Navigation Arrows */}
                  <button 
                    onClick={() => setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-colors opacity-0 group-hover:opacity-100 cursor-pointer z-20"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setCurrentSlide((prev) => (prev + 1) % heroImages.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-colors opacity-0 group-hover:opacity-100 cursor-pointer z-20"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  {/* Dot Indicators */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
                    {heroImages.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentSlide(i)}
                        className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${
                          currentSlide === i ? 'bg-mint-accent w-4' : 'bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div 
          onClick={() => handleScrollToSection('timeline-start')}
          className="absolute bottom-6 left-6 sm:left-12 lg:left-20 flex items-center gap-4 text-slate-400 dark:text-slate-500 cursor-pointer hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <ArrowDown className="w-4 h-4 animate-bounce" />
          <span className="text-[10px] uppercase font-bold tracking-widest">Explore formulation benefits</span>
        </div>
      </section>

      {/* 2. MEDIA TRUST BAR */}
      <section className="relative w-full py-12 border-y border-slate-200/40 dark:border-white/5 bg-emerald-50/20 dark:bg-emerald-950/5 backdrop-blur-md z-10">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.1 }
            }
          }}
          className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
        >
          <motion.div 
            variants={{
              hidden: { opacity: 0, x: -20 },
              show: { opacity: 1, x: 0, transition: { duration: 0.5 } }
            }}
            className="font-display font-bold text-[11px] tracking-widest text-slate-400 dark:text-slate-600 uppercase"
          >
            Clinically Evaluated & Featured In:
          </motion.div>
          <div className="flex flex-wrap items-center gap-x-12 gap-y-6">
            <motion.span 
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: { opacity: 1, y: 0 }
              }}
              whileHover={{ scale: 1.1, color: '#00b589' }}
              className="font-display font-bold text-lg tracking-tight text-slate-300 dark:text-slate-600 hover:text-slate-800 dark:hover:text-white transition-colors cursor-default"
            >
              Forbes
            </motion.span>
            <motion.span 
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: { opacity: 1, y: 0 }
              }}
              whileHover={{ scale: 1.1, color: '#00b589' }}
              className="font-serif italic font-black text-base text-slate-300 dark:text-slate-600 hover:text-slate-800 dark:hover:text-white transition-colors cursor-default lowercase"
            >
              marie claire
            </motion.span>
            <motion.span 
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: { opacity: 1, y: 0 }
              }}
              whileHover={{ scale: 1.1, color: '#00b589' }}
              className="font-display font-black text-xl tracking-tight text-slate-300 dark:text-slate-600 hover:text-slate-800 dark:hover:text-white transition-colors cursor-default"
            >
              GQ
            </motion.span>
            <motion.span 
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: { opacity: 1, y: 0 }
              }}
              whileHover={{ scale: 1.1, color: '#00b589' }}
              className="font-display font-bold text-base tracking-widest text-slate-300 dark:text-slate-600 hover:text-slate-800 dark:hover:text-white transition-colors cursor-default"
            >
              HELLO!
            </motion.span>
            <motion.span 
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: { opacity: 1, y: 0 }
              }}
              whileHover={{ scale: 1.1, color: '#00b589' }}
              className="font-sans font-bold text-sm tracking-widest text-slate-300 dark:text-slate-600 hover:text-slate-800 dark:hover:text-white transition-colors cursor-default uppercase"
            >
              GLAMOUR
            </motion.span>
          </div>
        </motion.div>
      </section>

      {/* 3. BENEFIT CARD SECTION (Shortened, new design language, animated on reveal) */}
      <section 
        id="timeline-start" 
        className="relative w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-28 z-10"
        style={{ backgroundImage: 'radial-gradient(#00e69b22 1px, transparent 1px)', backgroundSize: '24px 24px' }}
      >
        
        <div className="max-w-2xl mb-20">
          <div className="text-xs font-mono tracking-widest text-slate-400 uppercase mb-4">
            Synthesis Mechanics
          </div>
          <h2 className="section-heading text-slate-900 dark:text-white">
            Formulated Molecule By Molecule
          </h2>
        </div>

        {/* Shortened card container using clean modern cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {timelineFeatures.map((feat, index) => (
            <motion.div
              key={feat.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
              whileHover="hover"
              className="bg-white dark:bg-slate-950/40 border border-slate-200/40 dark:border-white/5 border-t-2 border-t-transparent p-8 rounded-[2rem] flex flex-col gap-6 hover:border-t-[#00e69b] hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <motion.div 
                  variants={{ hover: { scale: 1.15, rotate: 6 } }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/50 w-fit"
                >
                  {feat.icon}
                </motion.div>
              </div>
              
              <div className="space-y-1">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">
                  {feat.badge}
                </span>
                <motion.hr 
                  variants={{ hover: { width: 56 } }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  style={{ border: 'none', borderTop: '1px solid #00e69b', width: '32px', margin: '12px 0' }} 
                />
                <motion.h3 
                  variants={{ hover: { x: 4 } }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="font-display font-bold text-xl text-slate-900 dark:text-white"
                >
                  {feat.title}
                </motion.h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light mt-2">
                  {feat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </section>
    </div>
  )
}
