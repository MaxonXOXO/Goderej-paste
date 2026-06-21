import React, { useState, useEffect } from 'react'
import { Star, ShoppingCart, ArrowLeft, ShieldCheck, Truck, RefreshCw, Check, MessageSquare, Plus } from 'lucide-react'

export default function ProductDetail({ product, onBack, onAddToCart, theme }) {
  const [activeTab, setActiveTab] = useState(0) // Gallery thumbnail index
  const [quantity, setQuantity] = useState(1)
  const [reviews, setReviews] = useState([])
  const [newReview, setNewReview] = useState({ name: '', title: '', rating: 5, text: '' })
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [reviewSuccess, setReviewSuccess] = useState(false)

  const isDark = theme === 'dark'
  const strokeColor = isDark ? '#06b6d4' : '#10b981'
  const fillGradient = isDark ? 'url(#cyanGradDetail)' : 'url(#greenGradDetail)'

  // Scroll to top when product changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [product])

  // Initial Product Data & Gallery Configurations
  const getProductExtraData = (id) => {
    switch (id) {
      case 'prod-1':
        return {
          tagline: 'Daily Enamel Re-Mineralization & Cavity Protection',
          about: [
            'Formulated with 10% nano-hydroxyapatite (nHAp) to repair micro-cavities and strengthen enamel layers.',
            'Creates a protective mineral shield that resists acid erosion and bacterial plaque.',
            'Naturally sweetened with xylitol to promote salivary flow and neutralize oral pH.',
            'Fluoride-free, SLS-free, vegan-certified, and contains no artificial coloring.'
          ],
          specs: {
            'Product Dimensions': '1.8 x 1.8 x 6.2 inches; 4.2 Ounces',
            'Active Ingredients': '10% Nano-hydroxyapatite, Calcium Carbonate',
            'Flavors': 'Fresh Winter Mint',
            'Enamel Safety': 'RDA Value: 65 (Very Low Abrasiveness)',
            'Certifications': 'Vegan, Cruelty-Free, FDA Registered'
          },
          initialReviews: [
            { id: 1, name: 'Alex M.', rating: 5, date: 'June 10, 2026', title: 'Truly helps with sensitivity!', text: 'I have been using this daily active shield for two weeks and my cold-water pain is completely gone. Tastes extremely fresh without the chemical burning sensation.', verified: true },
            { id: 2, name: 'Sarah L.', rating: 4, date: 'June 3, 2026', title: 'Great mineral paste', text: 'My dentist recommended a nano-hydroxyapatite paste. This one is affordable and has a nice packaging. The texture is slightly thicker than normal paste but it foams just enough.', verified: true }
          ]
        }
      case 'prod-2':
        return {
          tagline: 'Active Oxygen Stain Extraction System',
          about: [
            'Utilizes micro-encapsulated active oxygen particles to lift persistent coffee, tea, and wine stains.',
            'Completely non-abrasive formula preserves enamel structure while brightening teeth.',
            'Visible shade lift in 7 days of consecutive nightly application.',
            'Infused with soothing aloe vera extract to protect sensitive gum tissues.'
          ],
          specs: {
            'Product Dimensions': '1.5 x 1.5 x 5.8 inches; 3.0 Ounces',
            'Active Ingredients': 'Phthalimidoperoxycaproic Acid (PAP), Aloe Vera Gel',
            'Flavors': 'Cool Mint Whisper',
            'Enamel Safety': 'RDA Value: 0 (Zero Abrasive Gel)',
            'Certifications': 'Peroxide-Free, Enamel Safe'
          },
          initialReviews: [
            { id: 1, name: 'David K.', rating: 5, date: 'June 18, 2026', title: 'Amazing shade improvement!', text: 'Usually whitening gels kill my teeth with sensitivity. This PAP active oxygen formulation is amazing! Zero pain, and my teeth look at least 3 shades lighter in a week.', verified: true },
            { id: 2, name: 'Monica T.', rating: 4, date: 'May 28, 2026', title: 'Excellent gel', text: 'Very easy to paint on. Doesn’t slide off into the gums. Love the mild minty flavor. Will buy again.', verified: true }
          ]
        }
      case 'prod-3':
        return {
          tagline: 'Botanical Lipid Restore & Gum Adhesion Complex',
          about: [
            'Infused with high-grade Coenzyme Q10 (CoQ10) and organic lipids to restore gum tissue integrity.',
            'Specifically targets anaerobic bacteria pockets beneath the gumline to reduce bleeding.',
            'Contains vitamin C to support collagen synthesis and tighten weak gum fibers.',
            'Rich in natural oils that nourish oral tissues for a healthier biome.'
          ],
          specs: {
            'Product Dimensions': '1.8 x 1.8 x 6.2 inches; 4.0 Ounces',
            'Active Ingredients': 'Coenzyme Q10, Chamomile Extract, Vitamin C',
            'Flavors': 'Herbal Mint & Tea Tree',
            'Enamel Safety': 'RDA Value: 50 (Extremely Gentle)',
            'Certifications': 'Sulfate-Free, Paraben-Free, Organic Actives'
          },
          initialReviews: [
            { id: 1, name: 'Elena R.', rating: 5, date: 'June 15, 2026', title: 'My gums stopped bleeding!', text: 'Highly recommend this if you suffer from red, bleeding gums. After 4 days of brushing with this paste, the redness went away. The tea tree oil tastes great.', verified: true },
            { id: 2, name: 'Robert J.', rating: 5, date: 'June 8, 2026', title: 'Fantastic organic therapy', text: 'This paste feels very soothing. It has a natural, subtle herbal scent. Definitely worth the price for healthy gums.', verified: true }
          ]
        }
      case 'prod-4':
        return {
          tagline: 'Bio-Sensor Acoustic Diagnostics & Sonic Cleansing',
          about: [
            'Equipped with 42,000 acoustic sonic vibrations per minute to sweep away micro-plaque.',
            'Features optical bio-sensors that map enamel reflectivity and synchronize with the diagnostic lab.',
            '3 cleaning modes: Clean (Daily), Soft (Sensitive Gums), and Polish (Stain removal).',
            'Includes wireless induction charging dock and smart 2-minute timer pulses.'
          ],
          specs: {
            'Product Dimensions': '1.0 x 1.0 x 9.5 inches; 6.5 Ounces',
            'Active Ingredients': 'Medical-grade Dupont Bristles, Bio-Reflective Sensors',
            'Flavors': 'N/A (Device)',
            'Battery Life': 'Up to 30 days on a single full charge',
            'Certifications': 'IPX7 Waterproof, Bluetooth Core Certified'
          },
          initialReviews: [
            { id: 1, name: 'Marcus G.', rating: 5, date: 'June 19, 2026', title: 'Incredible tech!', text: 'Connecting this to the SmartSmile app scanner is seamless. It literally maps where I need to brush better, and the custom paste recommendation is super accurate.', verified: true },
            { id: 2, name: 'Linda W.', rating: 4, date: 'June 11, 2026', title: 'Sleek brush, good clean', text: 'Very powerful vibrations. The bristles are soft enough for my sensitive spots. App integration is fun and helpful for tracking tooth health.', verified: true }
          ]
        }
      case 'prod-5':
        return {
          tagline: 'Strawberry Fluoride-Free Swallow-Safe Pediatric Care',
          about: [
            'Fluoride-free formula safe if swallowed by younger children.',
            'Uses mild nano-hydroxyapatite (nHAp) to protect and strengthen developing enamel.',
            'Delicious organic strawberry extract flavor kids love, with zero artificial sweeteners.',
            'Contains natural xylitol to fight acid-producing bacteria and balance oral pH.'
          ],
          specs: {
            'Product Dimensions': '1.5 x 1.5 x 5.0 inches; 3.0 Ounces',
            'Active Ingredients': 'Nano-hydroxyapatite, Organic Strawberry Essence, Xylitol',
            'Flavors': 'Sweet Strawberry',
            'Enamel Safety': 'RDA Value: 35 (Ultra-Gentle Pediatric Base)',
            'Certifications': 'Pediatrician Approved, Vegan, Cruelty-Free'
          },
          initialReviews: [
            { id: 1, name: 'Priya S.', rating: 5, date: 'June 20, 2026', title: 'Perfect for kids!', text: 'Finally a paste my kids look forward to brushing with! Knowing it is 100% safe if swallowed gives me total peace of mind. Highly recommended.', verified: true },
            { id: 2, name: 'Jatin D.', rating: 5, date: 'June 14, 2026', title: 'Delicious and effective', text: 'My daughter loves the strawberry flavor. Her dentist says her teeth look beautifully mineralized. Great product!', verified: true }
          ]
        }
      default:
        // Custom blended compound product details
        return {
          tagline: 'AI Diagnostics Bespoke Bio-Remediation Formulation',
          about: [
            'Individually batched using your custom enamel density scan metrics.',
            'Contains personalized dosages of nano-hydroxyapatite, CoQ10, and active minerals.',
            'Compounded with specific non-abrasive bases matching your sensitivity scale.',
            'Direct bio-feedback updates can be uploaded monthly to adjust formulation parameters.'
          ],
          specs: {
            'Product Dimensions': '1.8 x 1.8 x 6.2 inches; 4.0 Ounces',
            'Active Ingredients': 'Personalized Formulation (nHAp, CoQ10, Minerals)',
            'Flavors': 'Custom Spearmint',
            'Enamel Safety': 'Custom Configured (RDA 30-70)',
            'Certifications': 'Bespoke Compound, FDA Registered Lab'
          },
          initialReviews: [
            { id: 1, name: 'Gavin B.', rating: 5, date: 'June 20, 2026', title: 'Fits my teeth perfectly', text: 'I ran the diagnostic scanner, got #SMILE-93A, and ordered it. My sensitivity has dropped by half. Knowing this tube was batched just for my enamel signature is amazing.', verified: true },
            { id: 2, name: 'Tracy P.', rating: 5, date: 'June 17, 2026', title: 'Superb personalization', text: 'This is the future of dental care. Custom ingredients targeting exactly what I need. Tastes great and feels highly therapeutic.', verified: true }
          ]
        }
    }
  }

  const extraData = getProductExtraData(product.id)

  // Load reviews once
  useEffect(() => {
    setReviews(extraData.initialReviews)
    setActiveTab(0)
  }, [product.id])

  // Custom SVG Gallery Renderer
  const renderGalleryImage = (index) => {
    switch (product.id) {
      case 'prod-1': // Daily Active Shield
        if (index === 0) { // Front View
          return (
            <svg viewBox="0 0 100 160" className="w-48 h-72 drop-shadow-xl animate-float-slow">
              <path d="M30 30 C30 30 10 45 10 85 C10 120 15 140 15 145 L85 145 C85 140 90 120 90 85 C90 45 70 30 70 30 Z" fill={isDark ? "#0f172a" : "#ffffff"} stroke={strokeColor} strokeWidth="3" />
              <path d="M38 30 h24 v-10 h-24 z" fill={isDark ? "#1e293b" : "#cbd5e1"} stroke={strokeColor} strokeWidth="2" />
              <rect x="20" y="65" width="60" height="55" rx="6" fill={fillGradient} opacity="0.9" />
              <path d="M40 92 l6 6 l14-14" stroke="#ffffff" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <text x="50" y="132" fill={isDark ? "#94a3b8" : "#475569"} fontSize="8" fontWeight="bold" textAnchor="middle" letterSpacing="1">DAILY SHIELD</text>
              <rect x="13" y="145" width="74" height="10" rx="1.5" fill={isDark ? "#1e293b" : "#cbd5e1"} stroke={strokeColor} strokeWidth="2" />
            </svg>
          )
        } else if (index === 1) { // Ingredient Map
          return (
            <svg viewBox="0 0 160 160" className="w-56 h-56">
              <circle cx="80" cy="80" r="45" fill={isDark ? "rgba(30, 41, 59, 0.4)" : "rgba(255, 255, 255, 0.8)"} stroke={strokeColor} strokeWidth="1.5" strokeDasharray="4,4" />
              <circle cx="80" cy="80" r="15" fill={fillGradient} />
              <text x="80" y="83" fill="#ffffff" fontSize="6" fontWeight="bold" textAnchor="middle">nHAp</text>
              <line x1="80" y1="35" x2="80" y2="65" stroke={strokeColor} strokeWidth="1.5" />
              <line x1="80" y1="95" x2="80" y2="125" stroke={strokeColor} strokeWidth="1.5" />
              <line x1="35" y1="80" x2="65" y2="80" stroke={strokeColor} strokeWidth="1.5" />
              <line x1="95" y1="80" x2="125" y2="80" stroke={strokeColor} strokeWidth="1.5" />
              <circle cx="80" cy="30" r="8" fill={isDark ? "#0f172a" : "#cbd5e1"} />
              <circle cx="80" cy="130" r="8" fill={isDark ? "#0f172a" : "#cbd5e1"} />
              <circle cx="30" cy="80" r="8" fill={isDark ? "#0f172a" : "#cbd5e1"} />
              <circle cx="130" cy="80" r="8" fill={isDark ? "#0f172a" : "#cbd5e1"} />
              <text x="80" y="18" fill={isDark ? "#fff" : "#1e293b"} fontSize="7" fontWeight="bold" textAnchor="middle">Enamel Bind</text>
              <text x="80" y="146" fill={isDark ? "#fff" : "#1e293b"} fontSize="7" fontWeight="bold" textAnchor="middle">pH Neutral</text>
              <text x="30" y="68" fill={isDark ? "#fff" : "#1e293b"} fontSize="7" fontWeight="bold" textAnchor="middle">Xylitol</text>
              <text x="130" y="68" fill={isDark ? "#fff" : "#1e293b"} fontSize="7" fontWeight="bold" textAnchor="middle">Calcium</text>
            </svg>
          )
        } else if (index === 2) { // Cap Off View
          return (
            <svg viewBox="0 0 100 160" className="w-48 h-72">
              <path d="M30 60 C30 60 10 75 10 115 C10 140 15 155 15 159 L85 159 C85 155 90 140 90 115 C90 75 70 60 70 60 Z" fill={isDark ? "#0f172a" : "#ffffff"} stroke={strokeColor} strokeWidth="2.5" opacity="0.6" />
              {/* Exposed Threaded Tip */}
              <rect x="38" y="45" width="24" height="15" fill={isDark ? "#1e293b" : "#cbd5e1"} stroke={strokeColor} strokeWidth="2" />
              <line x1="38" y1="50" x2="62" y2="50" stroke={strokeColor} strokeWidth="1.5" />
              <line x1="38" y1="55" x2="62" y2="55" stroke={strokeColor} strokeWidth="1.5" />
              {/* Paste extrusion representation */}
              <path d="M50 45 Q50 25 35 20 Q48 12 55 25 Q55 45 50 45 Z" fill={fillGradient} opacity="0.9" />
              <text x="50" y="14" fill={isDark ? "#06b6d4" : "#10b981"} fontSize="7" fontWeight="black" textAnchor="middle">10% nHAp Clinical Gel</text>
            </svg>
          )
        } else { // Placed on Brush
          return (
            <svg viewBox="0 0 120 120" className="w-56 h-56">
              {/* Brush Head */}
              <rect x="25" y="80" width="70" height="12" rx="4" fill={isDark ? "#1e293b" : "#cbd5e1"} stroke={strokeColor} strokeWidth="1.5" />
              <line x1="60" y1="92" x2="60" y2="120" stroke={isDark ? "#1e293b" : "#cbd5e1"} strokeWidth="4" />
              {/* Bristles */}
              <rect x="30" y="62" width="6" height="18" fill="#cbd5e1" />
              <rect x="40" y="62" width="6" height="18" fill="#cbd5e1" />
              <rect x="50" y="62" width="6" height="18" fill="#cbd5e1" />
              <rect x="60" y="62" width="6" height="18" fill="#cbd5e1" />
              <rect x="70" y="62" width="6" height="18" fill="#cbd5e1" />
              <rect x="80" y="62" width="6" height="18" fill="#cbd5e1" />
              {/* Paste Layer */}
              <path d="M26 62 Q26 50 55 52 Q85 45 92 62 Z" fill={fillGradient} opacity="0.95" />
              <text x="60" y="38" fill={isDark ? "#94a3b8" : "#475569"} fontSize="8" fontWeight="bold" textAnchor="middle">PEA-SIZED AMOUNT</text>
            </svg>
          )
        }

      case 'prod-2': // Whitening Catalyst
        if (index === 0) { // Front View
          return (
            <svg viewBox="0 0 100 160" className="w-48 h-72 drop-shadow-xl animate-float-slow">
              <path d="M25 25 h50 v105 C75 138 65 148 50 148 C35 148 25 138 25 130 Z" fill={isDark ? "#0f172a" : "#ffffff"} stroke={strokeColor} strokeWidth="3" />
              <circle cx="50" cy="65" r="22" fill={fillGradient} opacity="0.85" />
              <path d="M42 65 h16 M50 57 v16" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
              <path d="M42 18 h16 v7 h-16 z" fill={isDark ? "#1e293b" : "#cbd5e1"} stroke={strokeColor} strokeWidth="2" />
              <text x="50" y="112" fill={isDark ? "#94a3b8" : "#475569"} fontSize="7.5" fontWeight="bold" textAnchor="middle" letterSpacing="0.5">ACTIVE OXYGEN</text>
              <line x1="38" y1="135" x2="62" y2="135" stroke={strokeColor} strokeWidth="2" />
            </svg>
          )
        } else if (index === 1) { // Oxygen Release Science
          return (
            <svg viewBox="0 0 160 160" className="w-56 h-56">
              <circle cx="80" cy="80" r="50" fill={isDark ? "#0f172a" : "#ffffff"} stroke={strokeColor} strokeWidth="2" />
              {/* Floating Oxygen Bubbles */}
              <circle cx="60" cy="60" r="10" fill={fillGradient} opacity="0.7" />
              <circle cx="100" cy="70" r="12" fill={fillGradient} opacity="0.8" />
              <circle cx="70" cy="100" r="8" fill={fillGradient} opacity="0.5" />
              <circle cx="110" cy="110" r="6" fill={fillGradient} opacity="0.6" />
              <text x="60" y="63" fill="#ffffff" fontSize="7" fontWeight="bold" textAnchor="middle">O2</text>
              <text x="100" y="74" fill="#ffffff" fontSize="8" fontWeight="bold" textAnchor="middle">O2</text>
              <text x="70" y="103" fill="#ffffff" fontSize="5" fontWeight="bold" textAnchor="middle">O2</text>
              <text x="80" y="142" fill={isDark ? "#94a3b8" : "#475569"} fontSize="8" fontWeight="bold" textAnchor="middle">Stain Bond Disruption</text>
            </svg>
          )
        } else if (index === 2) { // Non-Abrasive Demo
          return (
            <svg viewBox="0 0 140 140" className="w-56 h-56">
              <path d="M10 110 Q70 110 130 110" stroke={isDark ? "#1e293b" : "#cbd5e1"} strokeWidth="6" strokeLinecap="round" />
              {/* Enamel prism lattice */}
              <path d="M25 110 L25 80 Q35 70 45 80 L45 110" fill="none" stroke={strokeColor} strokeWidth="2" />
              <path d="M55 110 L55 80 Q65 70 75 80 L75 110" fill="none" stroke={strokeColor} strokeWidth="2" />
              <path d="M85 110 L85 80 Q95 70 105 80 L105 110" fill="none" stroke={strokeColor} strokeWidth="2" />
              {/* Gel coating */}
              <rect x="15" y="65" width="110" height="12" rx="4" fill={fillGradient} opacity="0.75" />
              <text x="70" y="52" fill={isDark ? "#fff" : "#1e293b"} fontSize="8" fontWeight="bold" textAnchor="middle">0 RDA Abrasiveness</text>
            </svg>
          )
        } else { // Application Brush
          return (
            <svg viewBox="0 0 120 120" className="w-56 h-56">
              <rect x="52" y="20" width="16" height="85" rx="3" fill={isDark ? "#1e293b" : "#ffffff"} stroke={strokeColor} strokeWidth="2" />
              <rect x="52" y="10" width="16" height="10" fill={fillGradient} opacity="0.9" />
              <line x1="60" y1="20" x2="60" y2="105" stroke={strokeColor} strokeWidth="1" />
              <circle cx="60" cy="65" r="4" fill={strokeColor} />
              <text x="60" y="115" fill={isDark ? "#94a3b8" : "#475569"} fontSize="8" fontWeight="bold" textAnchor="middle">Precision Paint Pen</text>
            </svg>
          )
        }

      case 'prod-3': // Gum Bio-Therapy
        if (index === 0) { // Front View
          return (
            <svg viewBox="0 0 100 160" className="w-48 h-72 drop-shadow-xl animate-float-slow">
              <path d="M30 30 C30 30 10 45 10 85 C10 120 15 140 15 145 L85 145 C85 140 90 120 90 85 C90 45 70 30 70 30 Z" fill={isDark ? "#0f172a" : "#ffffff"} stroke={strokeColor} strokeWidth="3" />
              <path d="M38 30 h24 v-10 h-24 z" fill={isDark ? "#1e293b" : "#cbd5e1"} stroke={strokeColor} strokeWidth="2" />
              <rect x="20" y="65" width="60" height="55" rx="6" fill={fillGradient} opacity="0.9" />
              <path d="M50 100 C50 100 42 92 42 86 C42 81 46 78 50 82 C54 78 58 81 58 86 C58 92 50 100 50 100 Z" fill="#ffffff" />
              <text x="50" y="132" fill={isDark ? "#94a3b8" : "#475569"} fontSize="8" fontWeight="bold" textAnchor="middle" letterSpacing="1">GUM BIOME</text>
              <rect x="13" y="145" width="74" height="10" rx="1.5" fill={isDark ? "#1e293b" : "#cbd5e1"} stroke={strokeColor} strokeWidth="2" />
            </svg>
          )
        } else if (index === 1) { // Gum restore process
          return (
            <svg viewBox="0 0 160 160" className="w-56 h-56">
              {/* Gumline rendering */}
              <path d="M20 90 Q40 70 60 90 Q80 70 100 90 Q120 70 140 90" stroke={strokeColor} strokeWidth="4" fill="none" />
              <path d="M20 92 L20 140 L140 140 L140 92 Z" fill={isDark ? "rgba(225, 29, 72, 0.15)" : "rgba(244, 63, 94, 0.15)"} />
              {/* CoQ10 molecules */}
              <circle cx="50" cy="50" r="10" fill={fillGradient} />
              <circle cx="110" cy="45" r="12" fill={fillGradient} />
              <text x="50" y="53" fill="#ffffff" fontSize="6.5" fontWeight="bold" textAnchor="middle">CoQ10</text>
              <text x="110" y="48" fill="#ffffff" fontSize="7.5" fontWeight="bold" textAnchor="middle">CoQ10</text>
              <path d="M50 60 L50 78" stroke={strokeColor} strokeWidth="1" strokeDasharray="2,2" />
              <path d="M110 57 L110 76" stroke={strokeColor} strokeWidth="1" strokeDasharray="2,2" />
              <text x="80" y="130" fill={isDark ? "#94a3b8" : "#475569"} fontSize="8" fontWeight="bold" textAnchor="middle">Tightens Cellular Adhesion</text>
            </svg>
          )
        } else if (index === 2) { // Botanical Lipid Mix
          return (
            <svg viewBox="0 0 140 140" className="w-56 h-56">
              <rect x="40" y="40" width="60" height="60" rx="10" fill={fillGradient} opacity="0.8" />
              <circle cx="70" cy="70" r="18" fill={isDark ? "#0f172a" : "#ffffff"} />
              {/* Leaf drawing */}
              <path d="M70 60 C78 60 82 68 70 80 C58 68 62 60 70 60 Z" fill={strokeColor} />
              <text x="70" y="120" fill={isDark ? "#fff" : "#1e293b"} fontSize="8" fontWeight="bold" textAnchor="middle">Natural Chamomile Oil</text>
            </svg>
          )
        } else { // Tube nozzle paste
          return (
            <svg viewBox="0 0 100 160" className="w-48 h-72">
              <path d="M30 60 C30 60 10 75 10 115 C10 140 15 155 15 159 L85 159 C85 155 90 140 90 115 C90 75 70 60 70 60 Z" fill={isDark ? "#0f172a" : "#ffffff"} stroke={strokeColor} strokeWidth="2.5" opacity="0.6" />
              <rect x="38" y="45" width="24" height="15" fill={isDark ? "#1e293b" : "#cbd5e1"} stroke={strokeColor} strokeWidth="2" />
              <path d="M50 45 Q40 20 60 15 Q65 10 70 20 Q60 45 50 45 Z" fill={isDark ? "#e11d48" : "#f43f5e"} opacity="0.8" />
              <text x="50" y="115" fill={isDark ? "#fff" : "#1e293b"} fontSize="8" fontWeight="bold" textAnchor="middle">CoQ10 Restorative Paste</text>
            </svg>
          )
        }

      case 'prod-4': // Sonic Bio-Brush
        if (index === 0) { // Front View
          return (
            <svg viewBox="0 0 100 160" className="w-48 h-72 drop-shadow-xl animate-float-slow">
              <rect x="42" y="45" width="16" height="100" rx="6" fill={isDark ? "#0f172a" : "#ffffff"} stroke={strokeColor} strokeWidth="3" />
              <line x1="50" y1="45" x2="50" y2="20" stroke={isDark ? "#94a3b8" : "#475569"} strokeWidth="4" />
              <path d="M42 20 C42 20 42 10 50 10 C58 10 58 20 58 20 Z" fill={fillGradient} opacity="0.9" />
              <circle cx="50" cy="80" r="4.5" fill={strokeColor} />
              <line x1="46" y1="130" x2="54" y2="130" stroke={isDark ? "#1e293b" : "#cbd5e1"} strokeWidth="2" />
              <text x="50" y="156" fill={isDark ? "#94a3b8" : "#475569"} fontSize="8" fontWeight="bold" textAnchor="middle">SONIC SYSTEM</text>
            </svg>
          )
        } else if (index === 1) { // Optical Sensor Mapping
          return (
            <svg viewBox="0 0 160 160" className="w-56 h-56">
              <circle cx="80" cy="80" r="50" fill={isDark ? "#0f172a" : "#ffffff"} stroke={strokeColor} strokeWidth="2" />
              <path d="M50 75 Q80 110 110 75" fill="none" stroke={strokeColor} strokeWidth="3" strokeDasharray="3,3" />
              {/* Scan beam */}
              <polygon points="80,40 60,75 100,75" fill={fillGradient} opacity="0.4" />
              <circle cx="80" cy="40" r="6" fill={isDark ? "#3b82f6" : "#06b6d4"} />
              <text x="80" y="142" fill={isDark ? "#94a3b8" : "#475569"} fontSize="8" fontWeight="bold" textAnchor="middle">Optical Enamel Scanner</text>
            </svg>
          )
        } else if (index === 2) { // 3 Cleansing Modes
          return (
            <svg viewBox="0 0 140 140" className="w-56 h-56">
              <rect x="20" y="20" width="100" height="100" rx="10" fill={isDark ? "rgba(30, 41, 59, 0.4)" : "#ffffff"} stroke={strokeColor} strokeWidth="1.5" />
              <rect x="30" y="32" width="80" height="22" rx="4" fill={fillGradient} opacity="0.9" />
              <text x="70" y="46" fill="#ffffff" fontSize="8" fontWeight="black" textAnchor="middle">CLEAN (42k VPM)</text>
              <rect x="30" y="60" width="80" height="22" rx="4" fill={isDark ? "#0f172a" : "#f1f5f9"} stroke={strokeColor} strokeWidth="1" />
              <text x="70" y="74" fill={isDark ? "#fff" : "#1e293b"} fontSize="8" fontWeight="bold" textAnchor="middle">SENSITIVE (35k VPM)</text>
              <rect x="30" y="88" width="80" height="22" rx="4" fill={isDark ? "#0f172a" : "#f1f5f9"} stroke={strokeColor} strokeWidth="1" />
              <text x="70" y="102" fill={isDark ? "#fff" : "#1e293b"} fontSize="8" fontWeight="bold" textAnchor="middle">POLISH (45k VPM)</text>
            </svg>
          )
        } else { // Charging Induction Dock
          return (
            <svg viewBox="0 0 120 120" className="w-56 h-56">
              <ellipse cx="60" cy="90" rx="35" ry="12" fill={isDark ? "#1e293b" : "#cbd5e1"} stroke={strokeColor} strokeWidth="2" />
              <rect x="52" y="40" width="16" height="48" rx="2" fill={isDark ? "#0f172a" : "#ffffff"} opacity="0.6" stroke={strokeColor} />
              {/* Charge lightning symbol */}
              <polygon points="60,55 56,65 60,65 58,75 64,63 60,63" fill={isDark ? "#06b6d4" : "#10b981"} />
              <text x="60" y="115" fill={isDark ? "#94a3b8" : "#475569"} fontSize="8" fontWeight="bold" textAnchor="middle">Inductive Charging Dock</text>
            </svg>
          )
        }

      case 'prod-5': // Kids Bio-Paste
        if (index === 0) { // Kids Front View
          return (
            <svg viewBox="0 0 100 160" className="w-48 h-72 drop-shadow-xl animate-float-slow">
              <defs>
                <linearGradient id="pinkGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#db2777" />
                </linearGradient>
              </defs>
              <path d="M30 30 C30 30 10 45 10 85 C10 120 15 140 15 145 L85 145 C85 140 90 120 90 85 C90 45 70 30 70 30 Z" fill={isDark ? "#0f172a" : "#ffffff"} stroke="#ec4899" strokeWidth="3" />
              <path d="M38 30 h24 v-10 h-24 z" fill={isDark ? "#1e293b" : "#fbcfe8"} stroke="#ec4899" strokeWidth="2" />
              <rect x="20" y="65" width="60" height="55" rx="6" fill="url(#pinkGrad)" opacity="0.9" />
              <polygon points="50,75 53,82 60,83 55,88 56,95 50,91 44,95 45,88 40,83 47,82" fill="#ffffff" />
              <text x="50" y="132" fill={isDark ? "#f472b6" : "#db2777"} fontSize="8" fontWeight="bold" textAnchor="middle" letterSpacing="1">KIDS SAFE</text>
              <rect x="13" y="145" width="74" height="10" rx="1.5" fill={isDark ? "#1e293b" : "#cbd5e1"} stroke="#ec4899" strokeWidth="2" />
            </svg>
          )
        } else if (index === 1) { // Swallow-Safe Ingredients
          return (
            <svg viewBox="0 0 160 160" className="w-56 h-56">
              <defs>
                <linearGradient id="pinkGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#db2777" />
                </linearGradient>
              </defs>
              <circle cx="80" cy="80" r="45" fill={isDark ? "rgba(30, 41, 59, 0.4)" : "rgba(255, 255, 255, 0.8)"} stroke="#ec4899" strokeWidth="1.5" strokeDasharray="4,4" />
              <circle cx="80" cy="80" r="15" fill="url(#pinkGrad)" />
              <text x="80" y="83" fill="#ffffff" fontSize="5" fontWeight="bold" textAnchor="middle">0% Fluoride</text>
              <line x1="80" y1="35" x2="80" y2="65" stroke="#ec4899" strokeWidth="1.5" />
              <line x1="80" y1="95" x2="80" y2="125" stroke="#ec4899" strokeWidth="1.5" />
              <line x1="35" y1="80" x2="65" y2="80" stroke="#ec4899" strokeWidth="1.5" />
              <line x1="95" y1="80" x2="125" y2="80" stroke="#ec4899" strokeWidth="1.5" />
              <circle cx="80" cy="30" r="8" fill={isDark ? "#0f172a" : "#fbcfe8"} />
              <circle cx="80" cy="130" r="8" fill={isDark ? "#0f172a" : "#fbcfe8"} />
              <circle cx="30" cy="80" r="8" fill={isDark ? "#0f172a" : "#fbcfe8"} />
              <circle cx="130" cy="80" r="8" fill={isDark ? "#0f172a" : "#fbcfe8"} />
              <text x="80" y="18" fill={isDark ? "#fff" : "#1e293b"} fontSize="7" fontWeight="bold" textAnchor="middle">Nano-HAp</text>
              <text x="80" y="146" fill={isDark ? "#fff" : "#1e293b"} fontSize="7" fontWeight="bold" textAnchor="middle">Strawberry</text>
              <text x="30" y="68" fill={isDark ? "#fff" : "#1e293b"} fontSize="7" fontWeight="bold" textAnchor="middle">Xylitol</text>
              <text x="130" y="68" fill={isDark ? "#fff" : "#1e293b"} fontSize="7" fontWeight="bold" textAnchor="middle">Calcium</text>
            </svg>
          )
        } else if (index === 2) { // Cap Off Strawberry Gel
          return (
            <svg viewBox="0 0 100 160" className="w-48 h-72">
              <defs>
                <linearGradient id="pinkGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#db2777" />
                </linearGradient>
              </defs>
              <path d="M30 60 C30 60 10 75 10 115 C10 140 15 155 15 159 L85 159 C85 155 90 140 90 115 C90 75 70 60 70 60 Z" fill={isDark ? "#0f172a" : "#ffffff"} stroke="#ec4899" strokeWidth="2.5" opacity="0.6" />
              <rect x="38" y="45" width="24" height="15" fill={isDark ? "#1e293b" : "#fbcfe8"} stroke="#ec4899" strokeWidth="2" />
              <line x1="38" y1="50" x2="62" y2="50" stroke="#ec4899" strokeWidth="1.5" />
              <line x1="38" y1="55" x2="62" y2="55" stroke="#ec4899" strokeWidth="1.5" />
              <path d="M50 45 Q50 25 35 20 Q48 12 55 25 Q55 45 50 45 Z" fill="url(#pinkGrad)" opacity="0.9" />
              <text x="50" y="14" fill={isDark ? "#f472b6" : "#e91e63"} fontSize="7" fontWeight="black" textAnchor="middle">Strawberry Gel</text>
            </svg>
          )
        } else { // Kids Brush
          return (
            <svg viewBox="0 0 120 120" className="w-56 h-56">
              <defs>
                <linearGradient id="pinkGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#db2777" />
                </linearGradient>
              </defs>
              <rect x="25" y="80" width="70" height="12" rx="4" fill={isDark ? "#1e293b" : "#fbcfe8"} stroke="#ec4899" strokeWidth="1.5" />
              <line x1="60" y1="92" x2="60" y2="120" stroke={isDark ? "#1e293b" : "#fbcfe8"} strokeWidth="4" />
              <rect x="30" y="62" width="6" height="18" fill="#fbcfe8" />
              <rect x="40" y="62" width="6" height="18" fill="#fbcfe8" />
              <rect x="50" y="62" width="6" height="18" fill="#fbcfe8" />
              <rect x="60" y="62" width="6" height="18" fill="#fbcfe8" />
              <rect x="70" y="62" width="6" height="18" fill="#fbcfe8" />
              <rect x="80" y="62" width="6" height="18" fill="#fbcfe8" />
              <path d="M26 62 Q26 50 55 52 Q85 45 92 62 Z" fill="url(#pinkGrad)" opacity="0.95" />
              <text x="60" y="38" fill={isDark ? "#f472b6" : "#db2777"} fontSize="8" fontWeight="bold" textAnchor="middle">PEA-SIZED AMOUNT</text>
            </svg>
          )
        }

      default: // Custom Tube #93A
        if (index === 0) { // Front View
          return (
            <svg viewBox="0 0 100 160" className="w-48 h-72 drop-shadow-xl animate-float-slow">
              <path d="M30 30 C30 30 10 45 10 85 C10 120 15 140 15 145 L85 145 C85 140 90 120 90 85 C90 45 70 30 70 30 Z" fill={isDark ? "#0f172a" : "#ffffff"} stroke={strokeColor} strokeWidth="3" />
              <path d="M38 30 h24 v-10 h-24 z" fill={isDark ? "#1e293b" : "#cbd5e1"} stroke={strokeColor} strokeWidth="2" />
              <rect x="25" y="65" width="50" height="60" rx="4" fill={fillGradient} opacity="0.8" />
              <text x="50" y="94" fill="#ffffff" fontSize="8" fontWeight="black" textAnchor="middle">AI BATCH</text>
              <text x="50" y="106" fill="#ffffff" fontSize="7" fontWeight="bold" textAnchor="middle">#93A</text>
              <rect x="13" y="145" width="74" height="10" rx="1.5" fill={isDark ? "#1e293b" : "#cbd5e1"} stroke={strokeColor} strokeWidth="2" />
            </svg>
          )
        } else if (index === 1) { // Enamel Density Scan Result
          return (
            <svg viewBox="0 0 160 160" className="w-56 h-56">
              <circle cx="80" cy="80" r="50" fill={isDark ? "#0f172a" : "#ffffff"} stroke={strokeColor} strokeWidth="2" />
              {/* Scan metrics rings */}
              <circle cx="80" cy="80" r="38" fill="none" stroke="#e2e8f0" strokeWidth="6" />
              <circle cx="80" cy="80" r="38" fill="none" stroke={strokeColor} strokeWidth="6" strokeDasharray="180,240" />
              <text x="80" y="78" fill={isDark ? "#fff" : "#1e293b"} fontSize="12" fontWeight="black" textAnchor="middle">79/100</text>
              <text x="80" y="92" fill={isDark ? "#94a3b8" : "#475569"} fontSize="6" fontWeight="bold" textAnchor="middle">BIOMETRIC SCORE</text>
              <text x="80" y="142" fill={isDark ? "#94a3b8" : "#475569"} fontSize="8" fontWeight="bold" textAnchor="middle">Scan Matching Lock</text>
            </svg>
          )
        } else if (index === 2) { // Compound composition
          return (
            <svg viewBox="0 0 140 140" className="w-56 h-56">
              <circle cx="70" cy="70" r="45" fill={fillGradient} opacity="0.2" />
              <rect x="35" y="45" width="30" height="20" rx="4" fill={fillGradient} />
              <text x="50" y="57" fill="#ffffff" fontSize="6.5" fontWeight="bold" textAnchor="middle">12% nHAp</text>
              <rect x="75" y="45" width="30" height="20" rx="4" fill={isDark ? "#3b82f6" : "#2563eb"} />
              <text x="90" y="57" fill="#ffffff" fontSize="6.5" fontWeight="bold" textAnchor="middle">CoQ10</text>
              <rect x="55" y="75" width="30" height="20" rx="4" fill={isDark ? "#e11d48" : "#f43f5e"} />
              <text x="70" y="87" fill="#ffffff" fontSize="6.5" fontWeight="bold" textAnchor="middle">Zinc Ions</text>
              <text x="70" y="118" fill={isDark ? "#fff" : "#1e293b"} fontSize="8" fontWeight="bold" textAnchor="middle">Targeted Micro-Dose</text>
            </svg>
          )
        } else { // Custom Packaging Box
          return (
            <svg viewBox="0 0 120 120" className="w-56 h-56">
              {/* Box packaging */}
              <polygon points="30,30 90,30 100,45 40,45" fill={isDark ? "#1e293b" : "#cbd5e1"} stroke={strokeColor} strokeWidth="1.5" />
              <polygon points="30,30 40,45 40,105 30,90" fill={isDark ? "#0f172a" : "#f1f5f9"} stroke={strokeColor} strokeWidth="1.5" />
              <polygon points="40,45 100,45 100,105 40,105" fill={fillGradient} stroke={strokeColor} strokeWidth="1.5" opacity="0.9" />
              <text x="70" y="75" fill="#ffffff" fontSize="8" fontWeight="black" textAnchor="middle">GODREJ SMART</text>
              <text x="70" y="85" fill="#ffffff" fontSize="6" fontWeight="bold" textAnchor="middle">CUSTOM BIOME BOX</text>
            </svg>
          )
        }
    }
  }

  const renderResponsiveSvg = (index, isThumbnail) => {
    if (product.images && product.images[index]) {
      return (
        <img 
          src={product.images[index]} 
          alt={`${product.name} - View ${index + 1}`} 
          className={isThumbnail ? "w-10 h-10 object-contain rounded-lg" : "max-w-full max-h-full object-contain rounded-2xl"} 
        />
      )
    }

    const element = renderGalleryImage(index)
    if (!element) return null
    
    const viewBox = element.props.viewBox || "0 0 100 100"
    const parts = viewBox.split(" ")
    const isSquare = parts[2] === parts[3]
    
    let targetClassName = ""
    if (isThumbnail) {
      targetClassName = isSquare ? "w-10 h-10 object-contain" : "w-8 h-12 object-contain"
    } else {
      const originalClass = element.props.className || ""
      const hasFloat = originalClass.includes("animate-float-slow")
      if (isSquare) {
        targetClassName = `w-48 h-48 sm:w-56 sm:h-56 object-contain ${hasFloat ? 'animate-float-slow' : ''}`
      } else {
        targetClassName = `w-44 h-66 sm:w-48 sm:h-72 object-contain ${hasFloat ? 'animate-float-slow' : ''} drop-shadow-xl`
      }
    }
    
    return React.cloneElement(element, { className: targetClassName })
  }

  // Handle submitting new review
  const handleReviewSubmit = (e) => {
    e.preventDefault()
    if (!newReview.name || !newReview.title || !newReview.text) return

    const newEntry = {
      id: Date.now(),
      name: newReview.name,
      rating: parseInt(newReview.rating),
      date: 'Just Now',
      title: newReview.title,
      text: newReview.text,
      verified: true
    }

    setReviews((prev) => [newEntry, ...prev])
    setNewReview({ name: '', title: '', rating: 5, text: '' })
    setShowReviewForm(false)
    setReviewSuccess(true)

    // Clear success banner after 4s
    setTimeout(() => {
      setReviewSuccess(false)
    }, 4000)
  }

  const averageRating = (reviews.reduce((acc, curr) => acc + curr.rating, 0) / (reviews.length || 1)).toFixed(1)

  return (
    <div className="relative w-full py-28 px-4 bg-theme-main transition-colors duration-400">
      
      {/* Dynamic gradients */}
      <div className="absolute top-24 left-10 w-[300px] h-[300px] rounded-full radial-glow pointer-events-none" />
      <div className="absolute top-[60vh] right-10 w-[350px] h-[350px] rounded-full radial-glow-blue pointer-events-none" />

      <svg className="hidden">
        <defs>
          <linearGradient id="greenGradDetail" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
          <linearGradient id="cyanGradDetail" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
      </svg>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Back and Breadcrumbs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:text-emerald-500 dark:hover:text-cyan-400 cursor-pointer shadow-sm hover:shadow-md transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Bio-Tech Catalog
          </button>
          
          <div className="text-xs font-semibold text-slate-400">
            Apothecary &gt; Therapeutics &gt; <span className="text-slate-600 dark:text-slate-200">{product.name}</span>
          </div>
        </div>

        {/* Amazon-style Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left Column: Gallery */}
          <div className="lg:col-span-5 flex flex-col sm:flex-row gap-4 items-center w-full">
            
            <div className="flex sm:flex-col gap-2 order-2 sm:order-1 overflow-x-auto sm:overflow-x-visible py-2 sm:py-0 w-full sm:w-auto">
              {Array.from({ length: product.images ? product.images.length : 4 }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`w-14 h-14 rounded-xl flex items-center justify-center bg-slate-50 dark:bg-slate-950 border transition-all cursor-pointer flex-shrink-0 ${
                    activeTab === idx 
                      ? `border-2 border-emerald-500 dark:border-cyan-400 shadow-md scale-102` 
                      : 'border-slate-200 dark:border-white/5 opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-center w-full h-full p-2">
                    {renderResponsiveSvg(idx, true)}
                  </div>
                </button>
              ))}
            </div>

            <div className="flex-1 order-1 sm:order-2 w-full aspect-square rounded-3xl glass-panel-glow border border-slate-200/60 dark:border-white/10 flex items-center justify-center relative p-8 shadow-xl">
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full border border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-slate-900/50 text-[9px] font-extrabold uppercase text-slate-500">
                {product.images ? `Product Gallery View ${activeTab + 1}` : (
                  <>
                    {activeTab === 0 && "Front Facing Product"}
                    {activeTab === 1 && "Compound Active Ingredients"}
                    {activeTab === 2 && "Application Details"}
                    {activeTab === 3 && "Usage Guidelines"}
                  </>
                )}
              </div>
              
              <div className="w-full h-full flex items-center justify-center">
                {renderResponsiveSvg(activeTab, false)}
              </div>
            </div>

          </div>

          {/* Middle Column: Specs */}
          <div className="lg:col-span-4 space-y-5">
            
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 dark:text-cyan-400">
                Godrej SmartSmile Bio-Tech
              </span>
              <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-900 dark:text-white leading-tight mt-1">
                {product.name}
              </h1>
              <p className="text-xs text-slate-400 font-semibold italic mt-1">
                {extraData.tagline}
              </p>
            </div>

            <div className="flex items-center gap-2 border-y border-slate-200/50 dark:border-white/5 py-3">
              <div className="flex items-center text-amber-500">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className={`w-4 h-4 ${star <= Math.round(parseFloat(averageRating)) ? 'fill-current' : 'opacity-35'}`} />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-800 dark:text-white">{averageRating} out of 5</span>
              <span className="text-xs text-slate-400">|</span>
              <span className="text-xs text-slate-500 hover:text-emerald-500 dark:hover:text-cyan-400 cursor-pointer font-bold">
                {reviews.length} customer ratings
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-display font-black text-slate-900 dark:text-white">
                  ₹{product.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
                <span className="text-xs text-slate-400 line-through">
                  ₹{(product.price * 1.25).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
                <span className="text-xs text-emerald-600 dark:text-cyan-400 font-bold">
                  (Save 20%)
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                Prices include all compounding laboratory taxes. Free delivery on orders over ₹1,999.00.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-extrabold text-sm text-slate-900 dark:text-white">
                About this item
              </h3>
              <ul className="list-disc pl-4 text-xs text-slate-500 dark:text-slate-400 space-y-2 leading-relaxed">
                {extraData.about.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </div>

          </div>

          {/* Right Column: Buy Box */}
          <div className="lg:col-span-3 glass-panel border border-slate-200/50 dark:border-white/10 rounded-2xl p-4 shadow-md space-y-4">
            
            <div className="text-xs space-y-2">
              <div className="text-slate-800 dark:text-slate-200 font-bold text-sm">
                ₹{(product.price * quantity).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </div>
              
              <div className="text-emerald-600 dark:text-cyan-400 font-bold flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" />
                In Stock
              </div>

              <div className="text-slate-500">
                Ships from: <strong className="text-slate-700 dark:text-slate-300">Godrej Lab</strong>
              </div>
              <div className="text-slate-500">
                Sold by: <strong className="text-slate-700 dark:text-slate-300">SmartSmile</strong>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-slate-400">Qty:</label>
              <select
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                className="w-full p-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none text-slate-800 dark:text-white font-bold"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <button
                onClick={() => {
                  for (let i = 0; i < quantity; i++) {
                    onAddToCart(product)
                  }
                }}
                className="w-full py-2.5 rounded-xl bg-gradient-accent text-white font-bold text-xs uppercase tracking-wider shadow-sm hover:opacity-90 cursor-pointer flex items-center justify-center gap-1.5 transition-all"
              >
                <ShoppingCart className="w-4 h-4" />
                Add to System
              </button>
              
              <button
                onClick={() => {
                  for (let i = 0; i < quantity; i++) {
                    onAddToCart(product)
                  }
                }}
                className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white font-bold text-xs uppercase tracking-wider hover:bg-slate-100 dark:hover:bg-slate-900 cursor-pointer transition-all"
              >
                Buy Now
              </button>
            </div>

            <div className="border-t border-slate-200/50 dark:border-white/5 pt-3 space-y-2 text-[10px] text-slate-400">
              <div className="flex items-center gap-2">
                <Truck className="w-3.5 h-3.5 text-slate-500" />
                <span>Express bio-secure delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-slate-500" />
                <span>30-Day Quality Guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
                <span>Monthly refills optional</span>
              </div>
            </div>

          </div>

        </div>

        {/* Technical Specs */}
        <div className="glass-panel border border-slate-200/60 dark:border-white/10 rounded-2xl p-6 shadow-md mb-16">
          <h2 className="font-display font-extrabold text-base text-slate-900 dark:text-white mb-4">
            Technical Bio-Specifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
            {Object.entries(extraData.specs).map(([key, val]) => (
              <div key={key} className="flex justify-between border-b border-slate-100 dark:border-white/5 py-2 text-xs">
                <span className="font-semibold text-slate-400">{key}</span>
                <span className="font-bold text-slate-700 dark:text-slate-200 text-right">{val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-t border-slate-200/50 dark:border-white/5 pt-12">
          
          <div className="lg:col-span-4 space-y-4">
            <h2 className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
              Customer Reviews
            </h2>
            
            <div className="flex items-center gap-2">
              <div className="flex items-center text-amber-500">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className={`w-5 h-5 ${star <= Math.round(parseFloat(averageRating)) ? 'fill-current' : 'opacity-35'}`} />
                ))}
              </div>
              <span className="text-sm font-bold text-slate-900 dark:text-white">{averageRating} out of 5</span>
            </div>
            
            <p className="text-xs text-slate-400">
              Global rating statistics verified by clinical blockchain ledger records.
            </p>

            <div className="space-y-2 pt-2">
              {[
                { stars: 5, pct: 85 },
                { stars: 4, pct: 10 },
                { stars: 3, pct: 3 },
                { stars: 2, pct: 2 },
                { stars: 1, pct: 0 }
              ].map((row) => (
                <div key={row.stars} className="flex items-center gap-3 text-xs">
                  <span className="w-12 text-slate-400 font-semibold">{row.stars} star</span>
                  <div className="flex-1 h-3 bg-slate-100 dark:bg-slate-950 rounded-full overflow-hidden nm-inset">
                    <div 
                      className="h-full bg-gradient-accent rounded-full"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                  <span className="w-8 text-right font-bold text-slate-500 font-mono">{row.pct}%</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              {!showReviewForm ? (
                <button
                  onClick={() => setShowReviewForm(true)}
                  className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white hover:border-emerald-500 dark:hover:border-cyan-400 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  Write a Customer Review
                </button>
              ) : (
                <button
                  onClick={() => setShowReviewForm(false)}
                  className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-white/10 text-slate-400 text-xs font-bold text-center cursor-pointer"
                >
                  Cancel Review
                </button>
              )}
            </div>

            {reviewSuccess && (
              <div className="p-3 rounded-xl bg-emerald-500/10 dark:bg-cyan-500/10 border border-emerald-500/20 dark:border-cyan-500/20 text-emerald-600 dark:text-cyan-400 text-xs font-semibold">
                Thank you! Your formulation review was registered and cataloged successfully.
              </div>
            )}

          </div>

          <div className="lg:col-span-8 space-y-6">
            
            {showReviewForm && (
              <form onSubmit={handleReviewSubmit} className="glass-panel border border-slate-200/50 dark:border-white/10 rounded-2xl p-5 space-y-3 shadow-md">
                <h3 className="font-display font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1">
                  <Plus className="w-4 h-4 text-emerald-500" />
                  Submit Formulation Review
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Screen Name:</label>
                    <input
                      type="text"
                      required
                      value={newReview.name}
                      onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                      placeholder="e.g. John D."
                      className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-emerald-500 dark:focus:border-cyan-400 text-slate-900 dark:text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Review Rating:</label>
                    <select
                      value={newReview.rating}
                      onChange={(e) => setNewReview({ ...newReview, rating: parseInt(e.target.value) })}
                      className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none text-slate-800 dark:text-white font-bold"
                    >
                      <option value="5">5 Stars (Excellent)</option>
                      <option value="4">4 Stars (Good)</option>
                      <option value="3">3 Stars (Average)</option>
                      <option value="2">2 Stars (Poor)</option>
                      <option value="1">1 Star (Unacceptable)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Review Title:</label>
                  <input
                    type="text"
                    required
                    value={newReview.title}
                    onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
                    placeholder="Summarize your experience..."
                    className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-emerald-500 dark:focus:border-cyan-400 text-slate-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Detailed Feedback:</label>
                  <textarea
                    required
                    rows="3"
                    value={newReview.text}
                    onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
                    placeholder="Describe flavour, consistency, sensitivity drops, or packaging quality..."
                    className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-emerald-500 dark:focus:border-cyan-400 text-slate-900 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-accent text-white font-bold text-xs uppercase tracking-wider shadow-sm hover:opacity-90 cursor-pointer"
                >
                  Submit Formulation Log
                </button>
              </form>
            )}

            <div className="space-y-4">
              {reviews.map((rev) => (
                <div 
                  key={rev.id}
                  className="nm-outset bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-white/5 p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-white/10 flex items-center justify-center text-xs font-bold shadow-inner">
                        {rev.name[0]}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-800 dark:text-white">{rev.name}</span>
                        <span className="text-[10px] text-slate-400 block">{rev.date}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-1.5">
                      <div className="flex text-amber-500">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className={`w-3.5 h-3.5 ${star <= rev.rating ? 'fill-current' : 'opacity-25'}`} />
                        ))}
                      </div>
                      {rev.verified && (
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-cyan-400 border border-emerald-500/15">
                          Verified Formulation Record
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1 pl-1">
                    <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">{rev.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{rev.text}</p>
                  </div>

                  <div className="flex items-center gap-3 pt-1 border-t border-slate-100 dark:border-white/5 pl-1 text-[10px] text-slate-400">
                    <span>Helpful?</span>
                    <button className="px-2.5 py-0.5 rounded-md border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 hover:border-emerald-500 dark:hover:border-cyan-400 font-bold transition-all cursor-pointer">
                      Yes
                    </button>
                    <span>|</span>
                    <button className="hover:underline cursor-pointer">Report abuse</button>
                  </div>

                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </div>
  )
}
