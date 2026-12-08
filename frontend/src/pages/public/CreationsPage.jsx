import { useMemo } from 'react'
import { Link } from 'react-router'
import { cakeProducts } from '../../data/creationsData'

// Hero flagship photograph
import crystalWeddingImg from '../../assets/images/wd 2.jpg'

const CHAPTER_CONFIG = [
  {
    key: 'birthday',
    categoryId: 'birthdays',
    num: '01',
    title: 'Birthday Cakes',
    line: 'Expressive designs for celebrations worth remembering.',
    route: '/creations/birthday',
  },
  {
    key: 'wedding',
    categoryId: 'weddings',
    num: '02',
    title: 'Wedding Cakes',
    line: 'Elegant centrepieces for unforgettable receptions.',
    route: '/creations/wedding',
  },
  {
    key: 'graduation',
    categoryId: 'graduation',
    num: '03',
    title: 'Graduation Cakes',
    line: 'Stately tiers marking academic triumph.',
    route: '/creations/graduation',
  },
  {
    key: 'kwanjula',
    categoryId: 'traditional',
    num: '04',
    title: 'Kwanjula Cakes',
    line: 'Regal ceremonial tiers honouring heritage.',
    route: '/creations/kwanjula',
  },
]

export default function CreationsPage() {
  const chapters = useMemo(() => {
    return CHAPTER_CONFIG.map((meta) => ({
      ...meta,
      cakes: cakeProducts.filter((c) => c.category === meta.categoryId).slice(0, 3),
    }))
  }, [])

  return (
    <div className="w-full bg-[#141210] text-brand-white font-sans selection:bg-primary-gold selection:text-dark-canvas overflow-x-hidden">
      {/* ===================================================================
          1. OPENING SCENE (HERO) — The Chiaroscuro Exhibition (Scene 01)
          =================================================================== */}
      <section
        aria-label="The Exhibition Catalogue Opening"
        className="relative w-full min-h-[calc(100svh-5rem)] flex items-center bg-[#141210] overflow-hidden"
      >
        <img
          src={crystalWeddingImg}
          alt="Four-tier ivory wedding cake adorned with handcrafted white sugar magnolias"
          className="absolute inset-0 w-full h-full object-cover object-[72%_25%] md:object-[75%_center] pointer-events-none select-none"
        />

        {/* Chiaroscuro Lighting Scrims */}
        <div
          aria-hidden="true"
          className="md:hidden absolute inset-0 bg-[#141210]/65 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-y-0 left-0 md:w-[66%] lg:w-[58%] bg-gradient-to-r from-[#141210]/95 via-[#141210]/72 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[#141210] to-transparent pointer-events-none"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-20">
          <div className="max-w-xl flex flex-col items-center text-center sm:items-start sm:text-left">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span aria-hidden="true" className="w-5 h-[1px] bg-primary-gold hidden sm:inline-block" />
              <span className="text-[11px] font-mono uppercase tracking-[0.26em] text-champagne-gold">
                The Exhibition Catalogue
              </span>
            </div>

            <h1 className="font-serif font-normal text-4xl sm:text-6xl lg:text-[4.5rem] leading-[1.04] tracking-tight text-brand-white">
              Our <span className="italic text-primary-gold block sm:inline">Creations</span>
            </h1>

            <p className="font-sans text-sm sm:text-base text-gray-200 leading-relaxed max-w-md mt-5 mb-8 font-normal">
              A world of cakes made for meaningful celebrations&mdash;from intimate milestones to grand reception centrepieces.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center sm:justify-start gap-3 sm:gap-4 w-full sm:w-auto">
              <a
                href="#catalogue-exhibition"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('catalogue-exhibition')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded text-xs sm:text-sm font-sans font-semibold tracking-[0.16em] uppercase bg-primary-gold text-[#141210] hover:bg-gold-highlight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#141210] min-h-[44px] whitespace-nowrap cursor-pointer"
              >
                <span>Explore Our Collection</span>
                <span aria-hidden="true">&darr;</span>
              </a>
              <Link
                to="/custom-cake"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded text-xs sm:text-sm font-sans font-semibold tracking-[0.16em] uppercase border border-primary-gold/60 bg-[#141210]/60 text-champagne-gold hover:border-primary-gold hover:text-white hover:bg-primary-gold/10 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#141210] min-h-[44px] whitespace-nowrap"
              >
                <span>Custom Request</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          2. MAIN EXHIBITION BODY — SPACIOUS SPLIT GALLERY (Refined Scene 04)
          Generous breathing room between categories, minimal wording
          =================================================================== */}
      <main id="catalogue-exhibition" className="w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-20 sm:py-28 lg:py-32 space-y-24 sm:space-y-32 lg:space-y-40">
          {chapters.map((ch, idx) => {
            const leadCake = ch.cakes[0]
            const companionCakes = ch.cakes.slice(1, 3)
            const isFlipped = idx % 2 === 1

            return (
              <section
                key={ch.key}
                id={`chapter-${ch.key}`}
                aria-label={ch.title}
                className="scroll-mt-24"
              >
                {/* Minimal Category Header */}
                <div className="flex items-baseline justify-between gap-4 pb-5 mb-8 sm:mb-10 border-b border-bronze/25">
                  <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[2.75rem] text-brand-white leading-tight">
                    {ch.title}
                  </h2>

                  <Link
                    to={ch.route}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans font-semibold tracking-[0.16em] uppercase text-primary-gold hover:text-gold-highlight transition-colors shrink-0 min-h-[44px] group"
                  >
                    <span>Explore Collection</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      &rarr;
                    </span>
                  </Link>
                </div>

                {/* Spacious Alternating Split Stage */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Lead Showcase Cake */}
                  {leadCake && (
                    <Link
                      to={`/creations/${leadCake.slug}`}
                      className={`lg:col-span-6 group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold ${
                        isFlipped ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="border border-primary-gold/30 group-hover:border-primary-gold/65 bg-[#181512] p-2 overflow-hidden transition-colors">
                        <div className="aspect-4/5 overflow-hidden">
                          <img
                            src={leadCake.image}
                            alt={leadCake.alt}
                            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02] block"
                          />
                        </div>
                      </div>
                      <div className="mt-4 flex items-baseline justify-between gap-4">
                        <h3 className="font-serif text-lg sm:text-xl text-brand-white group-hover:text-primary-gold transition-colors leading-snug">
                          {leadCake.name}
                        </h3>
                        <span className="font-mono text-xs sm:text-sm text-primary-gold shrink-0">
                          {leadCake.priceDisplay}
                        </span>
                      </div>
                    </Link>
                  )}

                  {/* Companion Two-Cake Pair */}
                  <div
                    className={`lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 ${
                      isFlipped ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    {companionCakes.map((cake) => (
                      <Link
                        key={cake.id}
                        to={`/creations/${cake.slug}`}
                        className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold"
                      >
                        <div className="border border-bronze/30 group-hover:border-primary-gold/60 bg-[#181512] p-1.5 overflow-hidden transition-colors">
                          <div className="aspect-4/5 overflow-hidden">
                            <img
                              src={cake.image}
                              alt={cake.alt}
                              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] block"
                            />
                          </div>
                        </div>
                        <h3 className="font-serif text-base text-brand-white group-hover:text-primary-gold transition-colors mt-3.5 leading-snug">
                          {cake.name}
                        </h3>
                        <span className="font-mono text-xs text-primary-gold block mt-1">
                          {cake.priceDisplay}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </section>
            )
          })}

        </div>

        {/* ---------------------------------------------------------------
            CHAPTER 5: CUSTOM CAKES — The Centered Atelier Horizon (Scene 04)
            --------------------------------------------------------------- */}
        <section
          id="chapter-custom-cakes"
          aria-label="Custom Cakes"
          className="scroll-mt-24 relative w-full min-h-[560px] flex items-center bg-[#141210] py-20 sm:py-28 border-t border-bronze/20 overflow-hidden"
        >
          <img
            src={crystalWeddingImg}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-15 pointer-events-none select-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#141210] via-[#141210]/70 to-[#141210] pointer-events-none"
          />

          <div className="relative z-10 w-full max-w-3xl mx-auto px-5 sm:px-8 text-center flex flex-col items-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="w-8 h-[1px] bg-primary-gold/50" />
              <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-champagne-gold">
                Bespoke Commissions
              </span>
              <span aria-hidden="true" className="w-8 h-[1px] bg-primary-gold/50" />
            </div>

            <h2 className="font-serif font-normal text-4xl sm:text-6xl text-brand-white leading-[1.06] mb-5">
              Custom <span className="italic text-primary-gold">Cakes</span>
            </h2>

            <p className="font-sans text-sm sm:text-base text-gray-200 leading-relaxed max-w-lg mb-8">
              Designed around your occasion, flavours, and style. Share an idea or reference image to begin your request.
            </p>

            <Link
              to="/custom-cake"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs sm:text-sm font-sans font-semibold tracking-[0.16em] uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#141210] min-h-[44px] group"
            >
              <span>Request a Custom Cake</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
