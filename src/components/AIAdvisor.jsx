import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, Camera, Sparkles, CheckCircle, RefreshCw, Award, ShoppingCart } from 'lucide-react'

// Dummy sample images for simulation
const SAMPLE_SMILES = [
  'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400'
]

export default function AIAdvisor({ onAddToCart, theme, onProductClick }) {
  const [scanState, setScanState] = useState('idle') // idle | scanning | results
  const [selectedImg, setSelectedImg] = useState(null)
  const [progress, setProgress] = useState(0)
  const fileInputRef = useRef(null)

  // Simulation Metrics
  const [metrics, setMetrics] = useState({
    enamel: 85,
    whitening: 72,
    sensitivity: 65,
    microbiome: 78,
    overall: 75
  })

  const isDark = theme === 'dark'

  const startAnalysis = (imageSrc) => {
    setSelectedImg(imageSrc)
    setScanState('scanning')
    setProgress(0)

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          const enamelScore = Math.floor(Math.random() * 20) + 75
          const whiteningScore = Math.floor(Math.random() * 25) + 65
          const sensitivityScore = Math.floor(Math.random() * 30) + 55
          const microbiomeScore = Math.floor(Math.random() * 20) + 75
          const overallScore = Math.round((enamelScore + whiteningScore + sensitivityScore + microbiomeScore) / 4)
          
          setMetrics({
            enamel: enamelScore,
            whitening: whiteningScore,
            sensitivity: sensitivityScore,
            microbiome: microbiomeScore,
            overall: overallScore
          })
          setScanState('results')
          return 100
        }
        return prev + 5
      })
    }, 150)
  }

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        if (event.target?.result) {
          startAnalysis(event.target.result)
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSampleClick = () => {
    const randomImg = SAMPLE_SMILES[Math.floor(Math.random() * SAMPLE_SMILES.length)]
    startAnalysis(randomImg)
  }

  const resetScanner = () => {
    setScanState('idle')
    setSelectedImg(null)
    setProgress(0)
  }

  const getScoreColorClass = (score) => {
    if (score >= 80) return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20'
    if (score >= 65) return 'text-teal-500 bg-teal-500/10 border-teal-500/20'
    return 'text-amber-500 bg-amber-500/10 border-amber-500/20'
  }

  return (
    <section id="advisor" className="relative w-full py-28 bg-gradient-to-b from-slate-50 via-slate-100 to-slate-50 dark:from-navy-dark dark:via-slate-900/40 dark:to-navy-dark transition-colors duration-500">
      
      {/* Light radial glows */}
      <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] rounded-full radial-glow pointer-events-none opacity-40" />
      <div className="absolute bottom-1/3 right-1/3 w-[500px] h-[500px] rounded-full radial-glow-blue pointer-events-none opacity-40" />

      <div className="container mx-auto px-6 sm:px-12 lg:px-20 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-20">
          <div className="lg:col-span-8 space-y-4">
            <div className="text-xs font-mono tracking-widest text-slate-400 uppercase">
              Biometric Diagnosis
            </div>
            <h2 className="section-heading text-slate-900 dark:text-white">
              Formulation Scan Lab
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-light">
              Upload a high-resolution smile photo. Our clinical neural pipeline maps enamel density parameters in real time.
            </p>
          </div>
        </div>

        {/* Lab Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Scanner Panel (Rounded-[2.5rem]) */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-950/40 border border-slate-200/40 dark:border-white/5 p-8 rounded-[2.5rem] shadow-sm flex flex-col gap-6">
            
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2 uppercase tracking-wider">
              <Camera className="w-4 h-4 text-mint-accent" />
              Biometric Scan Port
            </h3>

            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-50 dark:bg-slate-900/10 border border-slate-200/40 dark:border-white/5 flex flex-col items-center justify-center text-center p-6">
              
              <AnimatePresence mode="wait">
                
                {/* IDLE state */}
                {scanState === 'idle' && (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center gap-6"
                  >
                    <div className="w-14 h-14 rounded-full bg-white dark:bg-slate-900 flex items-center justify-center border border-slate-200/50 dark:border-white/10 text-slate-400 dark:text-slate-300">
                      <Upload className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-slate-700 dark:text-slate-200 uppercase tracking-widest">Load Smile Image</h4>
                      <p className="text-[10px] text-slate-400 mt-1 max-w-[200px] leading-relaxed">
                        Drag and drop or select file. Supports JPEG/PNG.
                      </p>
                    </div>
                    
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleFileUpload} 
                      className="hidden" 
                      accept="image/*"
                    />

                    <div className="flex flex-col gap-2.5 w-full max-w-[220px]">
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="editorial-btn px-6 py-3 rounded-full bg-mint-accent text-white hover:bg-mint-accent/90 text-[10px] font-bold uppercase tracking-wider text-center cursor-pointer"
                      >
                        Upload Photo
                      </button>
                      <button
                        onClick={handleSampleClick}
                        className="py-2.5 px-4 rounded-full border border-slate-200 dark:border-white/5 text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                      >
                        Use Sample smile
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* SCANNING state */}
                {scanState === 'scanning' && (
                  <motion.div
                    key="scanning"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex flex-col items-center justify-center p-0"
                  >
                    {selectedImg && (
                      <img 
                        src={selectedImg} 
                        alt="Scanning smile" 
                        className="w-full h-full object-cover filter brightness-[0.7] contrast-105"
                      />
                    )}

                    {/* Scanning Laser Bar */}
                    <motion.div 
                      animate={{ top: ['0%', '100%', '0%'] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute left-0 right-0 h-1 bg-mint-accent shadow-[0_0_15px_#00d29e] z-10"
                    />

                    <div className="absolute inset-0 bg-mint-accent/5 pointer-events-none" />

                    {/* Scanning progress display */}
                    <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-slate-950/80 border border-white/5 backdrop-blur-md flex items-center justify-between text-[10px] text-white">
                      <span className="font-mono tracking-wider font-bold">ANALYZING BIOMETRICS</span>
                      <span className="font-mono font-bold">{progress}%</span>
                    </div>
                  </motion.div>
                )}

                {/* RESULTS image display */}
                {scanState === 'results' && (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0"
                  >
                    {selectedImg && (
                      <img 
                        src={selectedImg} 
                        alt="Smile analyzed" 
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    
                    <button 
                      onClick={resetScanner}
                      className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-950/70 border border-white/5 hover:border-white/10 text-white cursor-pointer"
                      title="Scan new smile"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>

                    <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-slate-950/80 border border-white/5 backdrop-blur-sm flex items-center justify-between text-[10px] text-mint-accent font-bold uppercase tracking-wider">
                      <span className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5" /> Signature Locked</span>
                      <button onClick={resetScanner} className="hover:underline cursor-pointer">Re-Scan</button>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>

            </div>

          </div>

          {/* Right Column: Diagnostic Dashboard & Custom blended recommendation */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            <AnimatePresence mode="wait">
              
              {scanState !== 'results' ? (
                // Dashboard Idle / Scanning message
                <motion.div
                  key="idle-dash"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-white dark:bg-slate-950/40 border border-slate-200/40 dark:border-white/5 p-8 rounded-[2.5rem] shadow-sm flex flex-col justify-center items-center text-center min-h-[360px] gap-4"
                >
                  <Award className="w-10 h-10 text-slate-300 dark:text-slate-800 animate-pulse" />
                  <div className="space-y-1">
                    <h4 className="font-display font-bold text-base text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                      Waiting for Biometric Analysis
                    </h4>
                    <p className="text-xs text-slate-400 dark:text-slate-500 max-w-sm leading-relaxed font-light">
                      Please load a photo of your smile using the biometric port or try our sample smile to populate health scores and compound custom ingredients.
                    </p>
                  </div>
                </motion.div>
              ) : (
                // Detailed Results Dashboard & Product Generator
                <motion.div
                  key="results-dash"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  {/* Score & Metrics Cards */}
                  <div className="bg-white dark:bg-slate-950/40 border border-slate-200/40 dark:border-white/5 p-8 rounded-[2.5rem] shadow-sm space-y-6">
                    
                    <div className="flex justify-between items-center border-b border-slate-200/40 dark:border-white/5 pb-5">
                      <div>
                        <h4 className="font-display font-bold text-base text-slate-950 dark:text-white uppercase tracking-wider">Smile Diagnostic Report</h4>
                        <p className="text-[10px] text-slate-400 font-mono">Bio-handshake ID: SS-93821-A</p>
                      </div>
                      <div className={`px-4 py-1.5 rounded-full text-xs font-bold font-mono border ${getScoreColorClass(metrics.overall)}`}>
                        Score: {metrics.overall}/100
                      </div>
                    </div>

                    {/* Progress sliders */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                      
                      {/* Metric 1 */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-500 dark:text-slate-400 font-light">Enamel Mineral Density</span>
                          <span className="text-slate-900 dark:text-white font-mono">{metrics.enamel}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 dark:bg-slate-900 border border-slate-200/30 dark:border-white/5 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-mint-accent rounded-full transition-all duration-1000"
                            style={{ width: `${metrics.enamel}%` }}
                          />
                        </div>
                      </div>

                      {/* Metric 2 */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-500 dark:text-slate-400 font-light">Stain Extent (Whitening Need)</span>
                          <span className="text-slate-900 dark:text-white font-mono">{metrics.whitening}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 dark:bg-slate-900 border border-slate-200/30 dark:border-white/5 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-mint-accent rounded-full transition-all duration-1000"
                            style={{ width: `${metrics.whitening}%` }}
                          />
                        </div>
                      </div>

                      {/* Metric 3 */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-500 dark:text-slate-400 font-light">Dentin Exposure (Sensitivity)</span>
                          <span className="text-slate-900 dark:text-white font-mono">{metrics.sensitivity}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 dark:bg-slate-900 border border-slate-200/30 dark:border-white/5 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-mint-accent rounded-full transition-all duration-1000"
                            style={{ width: `${metrics.sensitivity}%` }}
                          />
                        </div>
                      </div>

                      {/* Metric 4 */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-500 dark:text-slate-400 font-light">Oral Microbiome Balance</span>
                          <span className="text-slate-900 dark:text-white font-mono">{metrics.microbiome}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 dark:bg-slate-900 border border-slate-200/30 dark:border-white/5 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-mint-accent rounded-full transition-all duration-1000"
                            style={{ width: `${metrics.microbiome}%` }}
                          />
                        </div>
                      </div>

                    </div>

                  </div>

                  {/* Recommendation Card */}
                  <div className="bg-white dark:bg-slate-950/40 border border-slate-200/40 dark:border-white/5 p-8 rounded-[2.5rem] shadow-sm flex flex-col sm:flex-row gap-6 items-center">
                    
                    {/* SVG Customized Tube visualization */}
                    <div 
                      onClick={() => onProductClick && onProductClick({
                        id: 'custom-smile-93a',
                        name: 'SmartSmile Custom #SMILE-93A',
                        price: 95.00,
                        image: 'custom-tube',
                        description: 'Bespoke clinical formulation compounded by AI matching algorithm parameters.'
                      })}
                      className="w-16 h-28 flex-shrink-0 flex items-center justify-center bg-slate-50 dark:bg-slate-900/30 border border-slate-200/40 dark:border-white/5 rounded-2xl p-2 cursor-pointer hover:scale-[1.02] transition-transform"
                    >
                      <svg viewBox="0 0 50 100" className="w-10 h-24 drop-shadow-[0_4px_10px_rgba(0,210,158,0.3)]">
                        <path 
                          d="M15 15 C15 15 5 28 5 55 C5 80 10 92 10 95 L40 95 C40 92 45 80 45 55 C45 28 35 15 35 15 Z" 
                          fill="none" 
                          stroke={isDark ? "#00d29e" : "#080e1c"} 
                          strokeWidth="2" 
                        />
                        <path d="M20 15 h10 v-5 h-10 z" fill="none" stroke={isDark ? "#00d29e" : "#080e1c"} strokeWidth="1" />
                        <rect x="12" y="32" width="26" height="40" rx="2" fill="none" stroke={isDark ? "#00d29e" : "#080e1c"} strokeWidth="1" strokeDasharray="2 2" />
                        <text x="25" y="55" fill={isDark ? "#ffffff" : "#080e1c"} fontSize="4.5" fontWeight="900" textAnchor="middle">AI BATCH</text>
                        <text x="25" y="62" fill={isDark ? "#ffffff" : "#080e1c"} fontSize="3.5" fontWeight="bold" textAnchor="middle">#93A</text>
                      </svg>
                    </div>

                    {/* Recommendation details */}
                    <div className="flex-1 space-y-4 text-center sm:text-left">
                      <div className="space-y-1">
                        <div className="text-[10px] text-mint-accent font-bold uppercase tracking-widest">COMPACT COMPOUND GENERATED</div>
                        <h4 
                          onClick={() => onProductClick && onProductClick({
                            id: 'custom-smile-93a',
                            name: 'SmartSmile Custom #SMILE-93A',
                            price: 95.00,
                            image: 'custom-tube',
                            description: 'Bespoke clinical formulation compounded by AI matching algorithm parameters.'
                          })}
                          className="font-display font-bold text-lg text-slate-950 dark:text-white cursor-pointer hover:text-slate-500 transition-colors"
                        >
                          SmartSmile Custom #SMILE-93A
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                          Batched with <strong className="text-slate-700 dark:text-slate-200">12% nano-hydroxyapatite (nHAp)</strong> to seal exposed dentin, and <strong className="text-slate-700 dark:text-slate-200">CoQ10 enzymes</strong> to optimize your microbiome.
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-slate-200/40 dark:border-white/5">
                        <div className="text-base font-display font-bold text-slate-900 dark:text-white">₹95.00</div>
                        
                        <button
                          onClick={() => onAddToCart({
                            id: 'custom-smile-93a',
                            name: 'SmartSmile Custom #SMILE-93A',
                            price: 95.00,
                            image: 'custom-tube',
                            description: 'Bespoke clinical formulation compounded by AI matching algorithm parameters.'
                          })}
                          className="editorial-btn px-6 py-3 rounded-full bg-mint-accent text-white hover:bg-mint-accent/90 text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          Add Custom Formulation
                        </button>
                      </div>
                    </div>

                  </div>

                </motion.div>
              )}

            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  )
}
