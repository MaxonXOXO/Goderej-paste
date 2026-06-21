import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ShoppingCart, Award, ArrowLeft, ArrowUpRight, SlidersHorizontal } from 'lucide-react'

export default function ProductShowcase({ onAddToCart, cartItems, theme, onProductClick, isShopOnly, onBackToHome }) {
  const [selectedAge, setSelectedAge] = useState('all')
  const [priceFilter, setPriceFilter] = useState('all')
  const [contentFilter, setContentFilter] = useState('all')
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false)

  const products = [
    {
      id: 'prod-1',
      name: 'Daily Active Shield',
      type: 'Apothecary Toothpaste',
      price: 99.00,
      rating: 4.9,
      reviews: 1420,
      badge: 'Bestseller',
      graphic: 'toothpaste-shield',
      ages: ['adults', 'seniors'],
      images: [
        '/products/paste1/photo1.png', 
        '/products/paste1/photo2.png',
        '/products/paste1/photo3.jpg',
        '/products/paste1/photo4.jpg'
      ],
      desc: 'Formulated with 10% nano-hydroxyapatite and mineral complexes for daily cavity defense.'
    },
    {
      id: 'prod-2',
      name: 'Whitening Catalyst',
      type: 'Clinical Therapy Gel',
      price: 89.00,
      rating: 4.8,
      reviews: 940,
      badge: 'Enamel Safe',
      graphic: 'whitening-gel',
      ages: ['adults'],
      images: [
        '/products/paste2/photo1.png',
        '/products/paste2/photo2.png',
        '/products/paste2/photo3.png',
        '/products/paste2/photo4.png'
      ],
      desc: 'Uses active oxygen technology to break down deep discoloration without sensitivity.'
    },
    {
      id: 'prod-3',
      name: 'Gum Bio-Therapy',
      type: 'Restorative Paste',
      price: 79.00,
      rating: 4.9,
      reviews: 820,
      badge: 'Clinical Grade',
      graphic: 'toothpaste-gum',
      ages: ['adults', 'seniors'],
      images: [
        '/products/paste5/Screenshot 2026-06-21 214613.png',
        '/products/paste5/Screenshot 2026-06-21 214620.png',
        '/products/paste5/Screenshot 2026-06-21 214626.png'
      ],
      desc: 'Infused with botanical lipids and CoQ10 to strengthen weak gums and reduce redness.'
    },
    {
      id: 'prod-5',
      name: 'Kids Bio-Paste',
      type: 'Pediatric Formula',
      price: 69.00,
      rating: 4.9,
      reviews: 310,
      badge: 'Kids Safe',
      graphic: 'toothpaste-kids',
      ages: ['kids'],
      images: [
        '/products/paste3/photo1.jpg',
        '/products/paste3/photo2.jpg'
      ],
      desc: 'Fluoride-free nano-hydroxyapatite paste with organic strawberry essence, 100% swallow-safe.'
    },
    {
      id: 'prod-4',
      name: 'Sonic Bio-Brush',
      type: 'Diagnostic Device',
      price: 9999.00,
      rating: 4.7,
      reviews: 430,
      badge: 'Smart Tech',
      graphic: 'sonic-brush',
      ages: ['adults', 'seniors'],
      images: [
        '/products/machine/photo2.png',
        '/products/machine/photo3.png',
        '/products/machine/photo1.png'
      ],
      desc: 'Features integrated optical bio-sensors that sync directly with the SmartSmile diagnostic app.'
    },
    {
      id: 'prod-6',
      name: 'Bio-Active Restoration',
      type: 'Apothecary Toothpaste',
      price: 85.00,
      rating: 4.8,
      reviews: 510,
      badge: 'New Arrival',
      graphic: 'toothpaste-shield',
      ages: ['adults', 'seniors'],
      images: [
        '/products/paste4/309c31fd-3274-42d7-af9c-ad7dcc90ad38.jfif'
      ],
      desc: 'Advanced bio-formula engineered to rebuild microscopic enamel cracks and lock in structural minerals.'
    }
  ]

  const isDark = theme === 'dark'
  const strokeColor = isDark ? '#00b589' : '#080e1c'

  const bundles = [
    {
      id: 'bundle-1',
      name: 'Diagnostic Starter Kit',
      desc: 'Synchronize optical bio-sensors with daily enamel therapy to configure your formulation batch dynamically.',
      price: 8999.00,
      originalPrice: 10187.00,
      saveBadge: 'Save 11%',
      items: [
        'Sonic Bio-Brush (Diagnostic Device)',
        'Daily Active Shield (Cavity Defense)',
        'Whitening Catalyst (Clinical Oxygen Gel)'
      ]
    },
    {
      id: 'bundle-2',
      name: 'Complete Regimen Set',
      desc: 'Formulated to restore gums, dissolve micro-stains, and protect sensitive pathways simultaneously.',
      price: 199.00,
      originalPrice: 267.00,
      saveBadge: 'Save 25%',
      items: [
        'Daily Active Shield (Cavity Defense)',
        'Whitening Catalyst (Clinical Oxygen Gel)',
        'Gum Bio-Therapy (Restorative CoQ10)'
      ]
    },
    {
      id: 'bundle-3',
      name: 'Family Enamel Pack',
      desc: 'Ensure comprehensive dental protection for the entire household with swallow-safe formulations for kids.',
      price: 259.00,
      originalPrice: 336.00,
      saveBadge: 'Save 23%',
      items: [
        '2x Daily Active Shield (Cavity Defense)',
        '2x Kids Bio-Paste (Strawberry NHAP)'
      ]
    }
  ]

  const getBadgeColor = (badge) => {
    switch (badge) {
      case 'Bestseller':
        return 'text-amber-500'
      case 'Enamel Safe':
        return 'text-emerald-500'
      case 'Clinical Grade':
        return 'text-blue-500'
      case 'Kids Safe':
        return 'text-purple-500'
      case 'Smart Tech':
        return 'text-rose-500 font-bold'
      case 'New Arrival':
        return 'text-emerald-400 font-bold'
      default:
        return 'text-slate-500'
    }
  }

  const renderProductGraphic = (type) => {
    switch (type) {
      case 'toothpaste-shield':
        return (
          <svg viewBox="0 0 80 140" className="w-14 h-24 stroke-[1]">
            <path d="M25 25 C25 25 10 38 10 75 C10 105 15 125 15 130 L65 130 C65 125 70 105 70 75 C70 38 55 25 55 25 Z" fill="none" stroke={strokeColor} strokeWidth="1.5" />
            <path d="M32 25 h16 v-8 h-16 z" fill="none" stroke={strokeColor} strokeWidth="1.2" />
            <rect x="25" y="65" width="30" height="35" rx="2" fill="none" stroke={strokeColor} strokeWidth="1" strokeDasharray="3 3" />
            <path d="M36 82.5 l3 3 l5-5" stroke={strokeColor} strokeWidth="1.5" fill="none" />
          </svg>
        )
      case 'whitening-gel':
        return (
          <svg viewBox="0 0 80 140" className="w-14 h-24 stroke-[1]">
            <path d="M20 20 h40 v90 C60 120 50 130 40 130 C30 130 20 120 20 110 Z" fill="none" stroke={strokeColor} strokeWidth="1.5" />
            <path d="M35 15 h10 v5 h-10 z" fill="none" stroke={strokeColor} strokeWidth="1.2" />
            <circle cx="40" cy="70" r="14" fill="none" stroke={strokeColor} strokeWidth="1" strokeDasharray="2 2" />
            <path d="M36 70 h8 M40 66 v8" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        )
      case 'toothpaste-gum':
        return (
          <svg viewBox="0 0 80 140" className="w-14 h-24 stroke-[1]">
            <path d="M25 25 C25 25 10 38 10 75 C10 105 15 125 15 130 L65 130 C65 125 70 105 70 75 C70 38 55 25 55 25 Z" fill="none" stroke={strokeColor} strokeWidth="1.5" />
            <path d="M32 25 h16 v-8 h-16 z" fill="none" stroke={strokeColor} strokeWidth="1.2" />
            <path d="M40 85 C40 85 34 80 34 75 C34 71 37 68 40 72 C43 68 46 71 46 75 C46 80 40 85 40 85 Z" fill="none" stroke={strokeColor} strokeWidth="1" />
          </svg>
        )
      case 'toothpaste-kids':
        return (
          <svg viewBox="0 0 80 140" className="w-14 h-24 stroke-[1]">
            <path d="M25 25 C25 25 10 38 10 75 C10 105 15 125 15 130 L65 130 C65 125 70 105 70 75 C70 38 55 25 55 25 Z" fill="none" stroke={strokeColor} strokeWidth="1.5" />
            <path d="M32 25 h16 v-8 h-16 z" fill="none" stroke={strokeColor} strokeWidth="1.2" />
            <polygon points="40,65 43,72 50,73 45,78 46,85 40,81 34,85 35,78 30,73 37,72" fill="none" stroke={strokeColor} strokeWidth="1" />
          </svg>
        )
      case 'sonic-brush':
        return (
          <svg viewBox="0 0 80 140" className="w-14 h-24 stroke-[1]">
            <rect x="34" y="35" width="12" height="95" rx="5" fill="none" stroke={strokeColor} strokeWidth="1.5" />
            <line x1="40" y1="35" x2="40" y2="15" stroke={strokeColor} strokeWidth="1.5" />
            <circle cx="40" cy="65" r="2.5" fill="none" stroke={strokeColor} strokeWidth="1" />
          </svg>
        )
      default:
        return null
    }
  }

  const filteredProducts = products.filter((prod) => {
    // Age Filter
    if (selectedAge !== 'all' && !prod.ages.includes(selectedAge)) {
      return false
    }
    
    // Price Filter
    if (priceFilter === 'under-80') {
      if (prod.price >= 80) return false
    } else if (priceFilter === '80-95') {
      if (prod.price < 80 || prod.price > 95) return false
    } else if (priceFilter === 'over-95') {
      if (prod.price <= 95) return false
    }
    
    // Content Filter
    if (contentFilter !== 'all') {
      const descLower = prod.desc.toLowerCase()
      
      if (contentFilter === 'nhap') {
        if (!descLower.includes('nano-hydroxyapatite') && !descLower.includes('nhap')) return false
      } else if (contentFilter === 'oxygen') {
        if (!descLower.includes('oxygen')) return false
      } else if (contentFilter === 'lipids') {
        if (!descLower.includes('lipids') && !descLower.includes('coq10')) return false
      } else if (contentFilter === 'fluoride-free') {
        if (!descLower.includes('fluoride-free')) return false
      }
    }
    
    return true
  })

  return (
    <section id="products" className="relative w-full py-28 bg-theme-main transition-colors duration-500">
      
      <div className="absolute top-1/3 right-1/5 w-[500px] h-[500px] rounded-full radial-glow pointer-events-none opacity-40" />
      <div className="absolute bottom-1/3 left-1/5 w-[500px] h-[500px] rounded-full radial-glow-blue pointer-events-none opacity-40" />

      <div className="container mx-auto px-6 sm:px-12 lg:px-20 max-w-7xl relative z-10">
        
        {isShopOnly && (
          <div className="mb-12 flex justify-start">
            <button 
              onClick={onBackToHome}
              className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-full border border-slate-200 dark:border-white/5 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:text-emerald-500 dark:hover:text-cyan-400 cursor-pointer shadow-sm hover:shadow-md transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </button>
          </div>
        )}

        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-20">
          <div className="lg:col-span-8 space-y-4">
            <div className="text-xs font-mono tracking-widest text-slate-400 uppercase">
              Formulated Diagnostics
            </div>
            <h2 className="section-heading text-slate-900 dark:text-white">
              The Therapeutics Lineup
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Curated clinical treatments engineered to address structural enamel defects and reinforce natural microbiome wellness.
            </p>
          </div>
        </div>

        {/* Original Age Filter Pills with Sliders Toggle Button */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 border-b border-slate-200/40 dark:border-white/5 pb-6">
          <div className="flex flex-wrap items-center gap-3">
            {[
              { id: 'all', label: 'All Formulations' },
              { id: 'kids', label: 'Kids (0-12)' },
              { id: 'adults', label: 'Adults (13-50)' },
              { id: 'seniors', label: 'Seniors (50+)' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedAge(cat.id)}
                className={`px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                  selectedAge === cat.id
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold'
                    : 'bg-transparent text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Toggle Advanced Filters */}
          <button
            onClick={() => setShowAdvancedFilters(prev => !prev)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 border cursor-pointer ${
              showAdvancedFilters
                ? 'bg-mint-accent text-white border-transparent'
                : 'bg-transparent border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:border-slate-400 dark:hover:border-white/25'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filters
            {(priceFilter !== 'all' || contentFilter !== 'all') && (
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            )}
          </button>
        </div>

        {/* Toggleable Advanced Extra Filters Panel */}
        <AnimatePresence>
          {showAdvancedFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden mb-12 border-b border-slate-200/40 dark:border-white/5 pb-8"
            >
              <div className="flex flex-wrap items-center gap-y-6 gap-x-8">
                
                {/* Price Range Filters */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mr-1">Price:</span>
                  {[
                    { id: 'all', label: 'All Prices' },
                    { id: 'under-80', label: '< ₹80' },
                    { id: '80-95', label: '₹80 - ₹95' },
                    { id: 'over-95', label: '> ₹95' }
                  ].map((pf) => (
                    <button
                      key={pf.id}
                      onClick={() => setPriceFilter(pf.id)}
                      className={`px-4 py-2 rounded-full text-[10px] font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                        priceFilter === pf.id
                          ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-sm'
                          : 'bg-slate-50 dark:bg-slate-900/50 text-slate-500 hover:text-slate-800 dark:hover:text-white border border-slate-200/20 dark:border-white/5'
                      }`}
                    >
                      {pf.label}
                    </button>
                  ))}
                </div>

                {/* Contents Filters */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mr-1">Actives:</span>
                  {[
                    { id: 'all', label: 'All Actives' },
                    { id: 'nhap', label: 'nHAp' },
                    { id: 'oxygen', label: 'Oxygen' },
                    { id: 'lipids', label: 'CoQ10' },
                    { id: 'fluoride-free', label: 'Fluoride-Free' }
                  ].map((cf) => (
                    <button
                      key={cf.id}
                      onClick={() => setContentFilter(cf.id)}
                      className={`px-4 py-2 rounded-full text-[10px] font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                        contentFilter === cf.id
                          ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-sm'
                          : 'bg-slate-50 dark:bg-slate-900/50 text-slate-500 hover:text-slate-800 dark:hover:text-white border border-slate-200/20 dark:border-white/5'
                      }`}
                    >
                      {cf.label}
                    </button>
                  ))}
                </div>

                {/* Reset Filters button */}
                {(priceFilter !== 'all' || contentFilter !== 'all') && (
                  <button
                    onClick={() => {
                      setPriceFilter('all')
                      setContentFilter('all')
                    }}
                    className="text-[10px] font-mono text-red-500 hover:text-red-600 transition-colors uppercase tracking-widest font-bold ml-auto cursor-pointer"
                  >
                    Reset Filters
                  </button>
                )}

              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Luxury Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12 min-h-[500px]">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product, index) => {
              const isInCart = cartItems.some(item => item.id === product.id)
              const cartItem = cartItems.find(item => item.id === product.id)
              const quantity = cartItem ? cartItem.quantity : 0

              const offsetClass = ''

              return (
                <div
                  key={product.id}
                  className={`flex flex-col justify-between group transition-all duration-500 ${offsetClass}`}
                >
                  
                  {/* Large minimal product photography container */}
                  <div 
                    onClick={() => onProductClick && onProductClick(product)}
                    className="w-full aspect-[4/5] rounded-3xl bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-white/5 flex items-center justify-center mb-6 cursor-pointer overflow-hidden transition-all duration-500 group-hover:border-slate-300 dark:group-hover:border-white/10"
                  >
                    <div className="w-full h-full flex items-center justify-center p-8 transition-transform duration-700 group-hover:scale-105">
                      {product.images && product.images[0] ? (
                        <img src={product.images[0]} alt={product.name} className="max-w-full max-h-full object-contain rounded-2xl" />
                      ) : (
                        renderProductGraphic(product.graphic)
                      )}
                    </div>
                  </div>

                  {/* Text Metadata Details */}
                  <div className="space-y-3 px-1">
                    
                    <div className="flex justify-between items-center text-[10px] font-mono tracking-widest uppercase">
                      <span className="text-slate-400">{product.type}</span>
                      <span className={`font-bold ${getBadgeColor(product.badge)}`}>{product.badge}</span>
                    </div>

                    <div className="flex justify-between items-start gap-4">
                      <h4 
                        onClick={() => onProductClick && onProductClick(product)}
                        className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white cursor-pointer group-hover:text-slate-500 transition-colors"
                      >
                        {product.name}
                      </h4>
                      <span className="font-display font-semibold text-slate-900 dark:text-white text-base">
                        ₹{product.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed font-light">
                      {product.desc}
                    </p>

                    {/* Clean rounded primary action button */}
                    <div className="pt-4 flex items-center justify-between border-t border-slate-200/40 dark:border-white/5 mt-4">
                      <div className="flex items-center gap-1 text-[10px] text-slate-400 font-mono">
                        <Star className="w-3 h-3 fill-amber-500 stroke-amber-500" />
                        <span className="font-bold text-slate-700 dark:text-white">{product.rating}</span>
                        <span>({product.reviews})</span>
                      </div>

                      <button
                        onClick={() => onAddToCart(product)}
                        className="editorial-btn px-5 py-2.5 text-[9px] font-bold rounded-full bg-mint-accent text-white hover:bg-mint-accent/90 border border-transparent hover:opacity-90 transition-all flex items-center gap-1.5 cursor-pointer uppercase tracking-wider"
                      >
                        <ShoppingCart className="w-3 h-3" />
                        {isInCart ? `Added (${quantity})` : 'Add formulation'}
                      </button>
                    </div>

                  </div>

                </div>
              )
            })
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
              <p className="text-sm text-slate-400 dark:text-slate-500 font-mono">No matching bio-formulations found.</p>
              <button 
                onClick={() => {
                  setSelectedAge('all')
                  setPriceFilter('all')
                  setContentFilter('all')
                }}
                className="mt-4 px-5 py-2.5 rounded-full border border-mint-accent text-mint-accent hover:bg-mint-accent hover:text-white transition-all text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>

        {/* Luxury Curated Bundles Section */}
        <div className="mt-32 pt-20 border-t border-slate-200/40 dark:border-white/5">
          {/* Section Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
            <div className="lg:col-span-8 space-y-4">
              <div className="text-xs font-mono tracking-widest text-mint-accent uppercase">
                Synergistic Dental Systems
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-black tracking-wide text-slate-900 dark:text-white uppercase">
                Curated Value Bundles
              </h3>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Combine diagnostic hardware with custom formulations to maximize active biological absorption.
              </p>
            </div>
          </div>

          {/* Bundles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {bundles.map((bundle) => {
              const isInCart = cartItems.some(item => item.id === bundle.id)
              const cartItem = cartItems.find(item => item.id === bundle.id)
              const quantity = cartItem ? cartItem.quantity : 0

              return (
                <div 
                  key={bundle.id}
                  className="flex flex-col justify-between p-8 rounded-3xl bg-slate-50/50 dark:bg-slate-950/20 border border-slate-200/40 dark:border-white/5 hover:border-mint-accent/20 transition-all duration-300 relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-mint-accent/5 rounded-full blur-xl pointer-events-none group-hover:bg-mint-accent/10 transition-colors" />

                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-[10px] font-mono tracking-widest uppercase">
                      <span className="text-mint-accent font-bold">{bundle.saveBadge}</span>
                      <span className="text-slate-400">Value Set</span>
                    </div>

                    <h4 className="font-display font-bold text-lg text-slate-900 dark:text-white group-hover:text-slate-500 transition-colors">
                      {bundle.name}
                    </h4>

                    <p className="text-xs text-slate-400 dark:text-slate-500 font-light leading-relaxed">
                      {bundle.desc}
                    </p>

                    <div className="py-3 border-y border-slate-200/40 dark:border-white/5 space-y-1.5">
                      <span className="text-[9px] font-mono uppercase tracking-widest text-slate-400 block">Includes:</span>
                      <ul className="text-[10px] text-slate-500 dark:text-slate-400 space-y-1">
                        {bundle.items.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-mint-accent" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 flex justify-between items-center">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-slate-400 line-through">
                        ₹{bundle.originalPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </span>
                      <span className="font-display font-semibold text-slate-900 dark:text-white text-base">
                        ₹{bundle.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </span>
                    </div>

                    <button
                      onClick={() => onAddToCart(bundle)}
                      className="editorial-btn px-5 py-2.5 text-[9px] font-bold rounded-full bg-mint-accent text-white hover:bg-mint-accent/90 border border-transparent hover:opacity-90 transition-all flex items-center gap-1.5 cursor-pointer uppercase tracking-wider"
                    >
                      <ShoppingCart className="w-3 h-3" />
                      {isInCart ? `Added (${quantity})` : 'Add Bundle'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}
