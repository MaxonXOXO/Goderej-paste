import React from 'react'
import { Star, ShieldCheck, ThumbsUp } from 'lucide-react'

export default function CustomerReviews() {
  const reviews = [
    {
      id: 'rev-1',
      user: 'Dr. Evelyn Martinez',
      title: 'Remarkable Occlusion of Dentin Tubules',
      text: 'As a practicing bio-dentist, I evaluated the Daily Active Shield under micro-reflectivity. The 10% nano-hydroxyapatite binds seamlessly within 7 days. Patients report an immediate drop in thermal sensitivity.',
      rating: 5,
      role: 'Clinical Bio-Dentist',
      verified: true,
      product: 'Daily Active Shield',
      likes: 84
    },
    {
      id: 'rev-2',
      user: 'Marcus K.',
      title: 'Custom #SMILE-93A is a Game Changer',
      text: 'My teeth scan flagged high dentin exposure. The AI recommendation adjusted CoQ10 enzymes and minerals to target exactly that. No more sensitivity when drinking cold brew. Incredible system!',
      rating: 5,
      role: 'Verified Patient',
      verified: true,
      product: 'SmartSmile Custom #SMILE-93A',
      likes: 56
    },
    {
      id: 'rev-3',
      user: 'Aria Chen',
      title: 'Noticeable Whitening Without Enamel Ache',
      text: 'I have always struggled with generic whitening strips since they hurt my gums. The Whitening Catalyst gel has zero sensitivity and lifted three shades of coffee stains within a fortnight.',
      rating: 5,
      role: 'Beta Formulation Group',
      verified: true,
      product: 'Whitening Catalyst',
      likes: 41
    }
  ]

  return (
    <section id="reviews" className="relative w-full py-32 bg-gradient-to-b from-slate-50 via-emerald-50/10 to-slate-100 dark:from-slate-950/20 dark:via-emerald-950/5 dark:to-slate-950/40 border-t border-slate-200/40 dark:border-white/5 transition-colors duration-500">
      
      <div className="container mx-auto px-6 sm:px-12 lg:px-20 max-w-7xl relative z-10">
        
        {/* Editorial Section Header */}
        <div className="max-w-2xl mb-24">
          <div className="text-xs font-mono tracking-widest text-slate-400 uppercase mb-4">
            Clinical Verification
          </div>
          <h2 className="section-heading text-slate-900 dark:text-white">
            Endorsed by Science. Proven in Practice.
          </h2>
        </div>

        {/* Large Editorial Review List (Spacious, Alternating & Asymmetrical) */}
        <div className="space-y-24">
          {reviews.map((rev, index) => {
            const isAlternate = index % 2 === 1
            return (
              <div 
                key={rev.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-slate-200/40 dark:border-white/5 pb-16`}
              >
                
                {/* Meta details & Reviewer details */}
                <div className={`lg:col-span-4 space-y-4 ${isAlternate ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-wider text-slate-400 uppercase">
                    <ShieldCheck className="w-3.5 h-3.5 text-mint-accent" />
                    <span>Verified Study</span>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-0.5">{rev.user}</h4>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">{rev.role}</span>
                  </div>

                  {/* Stars rating */}
                  <div className="flex items-center gap-1 text-slate-900 dark:text-white text-xs font-bold">
                    <div className="flex gap-0.5 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current" />
                      ))}
                    </div>
                    <span>{rev.rating}.0</span>
                  </div>

                  <div className="pt-2 text-[10px] text-slate-400 font-mono uppercase">
                    Tested: <span className="font-bold text-slate-700 dark:text-slate-200">{rev.product}</span>
                  </div>
                </div>

                {/* Big quote content */}
                <div className={`lg:col-span-8 space-y-4 ${isAlternate ? 'lg:order-1' : ''}`}>
                  <h3 className="font-display font-medium text-xl sm:text-2xl text-slate-900 dark:text-white leading-relaxed">
                    "{rev.text}"
                  </h3>
                  
                  <div className="flex items-center gap-6 text-[10px] text-slate-400">
                    <span className="font-mono uppercase">{rev.title}</span>
                    <button className="flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors">
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{rev.likes} Helpful</span>
                    </button>
                  </div>
                </div>

              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
