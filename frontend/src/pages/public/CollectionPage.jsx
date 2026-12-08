import { useState, useMemo, useEffect, useCallback } from 'react'
import { useParams, useSearchParams, Link } from 'react-router'
import { cakeProducts } from '../../data/creationsData'
import { collectionsConfig } from '../../data/collectionsConfig'

export default function CollectionPage({ categoryKey: propCategoryKey }) {
  const params = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const [activeModalIndex, setActiveModalIndex] = useState(null)

  // Resolve active category config
  const categoryKey = propCategoryKey || params.categoryKey || 'birthday'
  const config = collectionsConfig[categoryKey] || collectionsConfig.birthday

  // Resolve optional occasion sub-route
  const occasionSlug = params.occasion
  const routeKey = `${categoryKey}:${occasionSlug || ''}`
  const [prevRouteKey, setPrevRouteKey] = useState(routeKey)

  if (prevRouteKey !== routeKey) {
    setPrevRouteKey(routeKey)
    if (activeModalIndex !== null) {
      setActiveModalIndex(null)
    }
  }

  const activeOccasion = useMemo(() => {
    if (!occasionSlug) return null
    return config.occasions.find((o) => o.slug === occasionSlug) || null
  }, [config.occasions, occasionSlug])

  // Smoothly bring the filtered collection / commission section into view when an occasion is chosen
  useEffect(() => {
    if (!occasionSlug) return
    const timer = window.setTimeout(() => {
      document.getElementById('complete-collection')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 60)
    return () => window.clearTimeout(timer)
  }, [occasionSlug])

  // Filter products for this category
  const categoryProducts = useMemo(() => {
    return cakeProducts.filter(config.categoryFilter)
  }, [config])

  // Filter products if an occasion is active
  const filteredProducts = useMemo(() => {
    if (!activeOccasion) return categoryProducts
    return categoryProducts.filter(activeOccasion.matchPredicate)
  }, [categoryProducts, activeOccasion])

  // Highlighted featured creation (Scene 3)
  const featuredCake = useMemo(() => {
    return (
      categoryProducts.find((c) => c.id === config.featuredCakeId) ||
      categoryProducts[0] ||
      cakeProducts[0]
    )
  }, [categoryProducts, config.featuredCakeId])

  // Configurable pagination
  const pageSizeParam = parseInt(searchParams.get('pageSize'), 10)
  const pageSize = !isNaN(pageSizeParam) && pageSizeParam > 0 ? pageSizeParam : config.defaultPageSize || 8
  const totalItems = filteredProducts.length
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))

  const pageParam = parseInt(searchParams.get('page'), 10)
  const currentPage = !isNaN(pageParam) && pageParam >= 1 ? Math.min(pageParam, totalPages) : 1

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return filteredProducts.slice(start, start + pageSize)
  }, [filteredProducts, currentPage, pageSize])

  const goToPage = (page) => {
    const newParams = new URLSearchParams(searchParams)
    newParams.set('page', page.toString())
    setSearchParams(newParams)
    document.getElementById('complete-collection')?.scrollIntoView({ behavior: 'smooth' })
  }

  // Exhibition Lightbox helpers
  const quickViewCake = activeModalIndex !== null ? filteredProducts[activeModalIndex] : null

  const openLightbox = useCallback((cake) => {
    const idx = filteredProducts.findIndex((c) => c.id === cake.id)
    setActiveModalIndex(idx >= 0 ? idx : 0)
  }, [filteredProducts])

  const closeLightbox = useCallback(() => {
    setActiveModalIndex(null)
  }, [])

  const nextLightbox = useCallback(() => {
    if (activeModalIndex !== null && filteredProducts.length > 0) {
      setActiveModalIndex((prev) => (prev + 1) % filteredProducts.length)
    }
  }, [activeModalIndex, filteredProducts.length])

  const prevLightbox = useCallback(() => {
    if (activeModalIndex !== null && filteredProducts.length > 0) {
      setActiveModalIndex((prev) => (prev - 1 + filteredProducts.length) % filteredProducts.length)
    }
  }, [activeModalIndex, filteredProducts.length])

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (activeModalIndex === null) return

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox()
      else if (e.key === 'ArrowRight') nextLightbox()
      else if (e.key === 'ArrowLeft') prevLightbox()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeModalIndex, closeLightbox, nextLightbox, prevLightbox])

  return (
    <div className="w-full bg-[#141210] text-brand-white font-sans selection:bg-primary-gold selection:text-dark-canvas overflow-x-hidden">
      {/* ===================================================================
          SCENE 1: THE EXHIBITION LEDGER OPENING
          Full-bleed atmospheric stage with balanced vertical framing & ledger
          =================================================================== */}
      <section
        aria-label={`${config.title} Collection Opening Scene`}
        className="relative w-full min-h-[calc(100svh-5rem)] flex items-center bg-[#141210] px-4 sm:px-6 lg:px-12 py-16 sm:py-24 lg:py-28 overflow-hidden"
      >
        <img
          src={activeOccasion ? activeOccasion.image : config.heroImage}
          alt={activeOccasion ? activeOccasion.alt : config.heroAlt}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#141210]/95 via-[#141210]/65 to-[#141210]/90 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#141210]/70 via-transparent to-[#141210] pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Breadcrumb, Category Identity & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 mb-5 text-xs font-sans tracking-[0.14em] uppercase text-gray-400">
              <Link to="/creations" className="hover:text-primary-gold transition-colors">
                Our Creations
              </Link>
              <span aria-hidden="true" className="text-primary-gold/50">/</span>
              <Link to={config.route} className="text-champagne-gold hover:text-brand-white transition-colors">
                {config.title}
              </Link>
              {activeOccasion && (
                <>
                  <span aria-hidden="true" className="text-primary-gold/50">/</span>
                  <span className="text-primary-gold truncate max-w-[200px]">{activeOccasion.title}</span>
                </>
              )}
            </nav>

            <p className="text-xs font-sans uppercase tracking-[0.28em] text-primary-gold mb-4">
              {activeOccasion ? `${config.title} — ${activeOccasion.title}` : config.overline}
            </p>

            <h1 className="font-serif font-normal text-4xl sm:text-6xl lg:text-7xl text-brand-white leading-[1.06] tracking-tight mb-6">
              {activeOccasion ? (
                <>
                  <span className="block">{activeOccasion.title}</span>
                  <span className="italic text-primary-gold font-normal">Cakes</span>
                </>
              ) : (
                <>
                  {config.title}{' '}
                  <span className="italic text-primary-gold font-normal">{config.italicTitle}</span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-gray-200 font-light leading-relaxed max-w-lg mb-9">
              {activeOccasion ? activeOccasion.description : config.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#occasion-discovery"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('occasion-discovery')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs sm:text-sm font-sans font-semibold tracking-[0.16em] uppercase transition-colors duration-200 min-h-[44px] cursor-pointer group"
              >
                <span>Explore Occasions</span>
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-y-0.5">
                  &darr;
                </span>
              </a>

              <a
                href="#complete-collection"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('complete-collection')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded border border-primary-gold/50 text-champagne-gold hover:bg-primary-gold/10 hover:border-primary-gold text-xs sm:text-sm font-sans font-medium tracking-[0.14em] uppercase transition-colors duration-200 min-h-[44px]"
              >
                <span>View Collection ({totalItems})</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>

          {/* Right Column: Quiet Occasion Index */}
          <div className="lg:col-span-5 lg:justify-self-end w-full max-w-sm lg:pl-8 lg:border-l lg:border-primary-gold/25">
            <p className="text-[11px] font-sans uppercase tracking-[0.26em] text-champagne-gold mb-5">
              Curated Occasions
            </p>
            <ul className="space-y-4">
              {config.occasions.map((occ, idx) => {
                const isSelected = activeOccasion?.id === occ.id
                return (
                  <li key={occ.id}>
                    <Link
                      to={`/creations/${config.key}/${occ.slug}`}
                      className={`flex items-baseline justify-between gap-4 text-sm font-sans transition-colors group ${
                        isSelected
                          ? 'text-primary-gold font-medium'
                          : 'text-gray-200 hover:text-primary-gold'
                      }`}
                    >
                      <span>
                        <span className="text-xs font-mono text-primary-gold/75 mr-3">
                          0{idx + 1}
                        </span>
                        {occ.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-primary-gold/70 transition-transform duration-200 group-hover:translate-x-1"
                      >
                        &rarr;
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>

            {activeOccasion && (
              <div className="mt-6 pt-5 border-t border-white/10">
                <Link
                  to={config.route}
                  className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.18em] text-champagne-gold hover:text-primary-gold transition-colors"
                >
                  <span aria-hidden="true">&larr;</span>
                  <span>All {config.title} Occasions</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ===================================================================
          SCENE 2: THE PANORAMA SHOWCASE (OCCASION DISCOVERY)
          Wide lead occasion stage followed by clean borderless portraits
          =================================================================== */}
      <section
        id="occasion-discovery"
        aria-label={`${config.title} Occasion Discovery`}
        className="scroll-mt-24 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-20 sm:py-28 lg:py-32"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-20">
          <div>
            <p className="text-xs font-sans uppercase tracking-[0.26em] text-primary-gold mb-3">
              {config.romanNumeral} &mdash; {config.occasions.length} Occasions
            </p>
            <h2 className="font-serif font-normal text-3xl sm:text-5xl text-brand-white leading-tight">
              Curated by <span className="italic text-primary-gold">Celebration</span>
            </h2>
          </div>

          {activeOccasion && (
            <Link
              to={config.route}
              className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.18em] text-champagne-gold hover:text-primary-gold transition-colors self-start md:self-auto"
            >
              <span>View All {config.title} Pieces</span>
              <span aria-hidden="true">&times;</span>
            </Link>
          )}
        </div>

        {config.occasions[0] && (
          <Link
            to={`${config.route}/${config.occasions[0].slug}`}
            aria-label={`Explore ${config.occasions[0].title}`}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center mb-20 sm:mb-28 group"
          >
            <div className="lg:col-span-7 aspect-[16/10] overflow-hidden bg-[#181512]">
              <img
                src={config.occasions[0].image}
                alt={config.occasions[0].alt}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-103"
                loading="lazy"
              />
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs font-mono uppercase tracking-[0.24em] text-primary-gold mb-3">
                01 &mdash; {activeOccasion?.slug === config.occasions[0].slug ? 'Currently Viewing' : 'Lead Occasion'}
              </p>
              <h3
                className={`font-serif font-normal text-3xl sm:text-4xl transition-colors mb-4 ${
                  activeOccasion?.slug === config.occasions[0].slug
                    ? 'text-primary-gold'
                    : 'text-brand-white group-hover:text-primary-gold'
                }`}
              >
                {config.occasions[0].title}
              </h3>
              <p className="text-base text-gray-300 font-light leading-relaxed mb-7">
                {config.occasions[0].description}
              </p>
              <span className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.18em] text-champagne-gold group-hover:text-primary-gold">
                <span>Explore {config.occasions[0].title}</span>
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                  &rarr;
                </span>
              </span>
            </div>
          </Link>
        )}

        {config.occasions.length > 1 && (
          <div
            className={`grid grid-cols-1 gap-12 lg:gap-14 ${
              config.occasions.length === 2
                ? 'max-w-xl'
                : config.occasions.length === 4
                  ? 'sm:grid-cols-2 lg:grid-cols-3'
                  : 'sm:grid-cols-2'
            }`}
          >
            {config.occasions.slice(1).map((occasion, idx) => {
              const isSelected = activeOccasion?.slug === occasion.slug
              return (
                <Link
                  key={occasion.id}
                  to={`${config.route}/${occasion.slug}`}
                  aria-label={`Explore ${occasion.title}`}
                  className="group block"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#181512] mb-5">
                    <img
                      src={occasion.image}
                      alt={occasion.alt}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-103"
                      loading="lazy"
                    />
                  </div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-primary-gold/80 mb-1.5">
                    0{idx + 2}
                    {isSelected ? ' — Viewing' : ''}
                  </p>
                  <h3
                    className={`font-serif font-normal text-2xl transition-colors mb-1.5 ${
                      isSelected
                        ? 'text-primary-gold'
                        : 'text-brand-white group-hover:text-primary-gold'
                    }`}
                  >
                    {occasion.title}
                  </h3>
                  <span className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.16em] text-champagne-gold/85 group-hover:text-primary-gold">
                    <span>Explore</span>
                    <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </span>
                </Link>
              )
            })}
          </div>
        )}
      </section>

      {/* ===================================================================
          SCENE 3: THE THREE-COLUMN MUSEUM FOLIO (FEATURED SPOTLIGHT)
          Exhibition metadata plaque left, tall clean cake center, action right
          =================================================================== */}
      {featuredCake && !activeOccasion && (
        <section
          id="featured-spotlight"
          aria-label={`Featured Creation Spotlight: ${featuredCake.name}`}
          className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-20 sm:py-28 lg:py-32"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-3 space-y-6 order-2 lg:order-1">
              <div>
                <p className="text-[11px] font-sans uppercase tracking-[0.24em] text-primary-gold mb-1">
                  Edition
                </p>
                <p className="text-sm text-brand-white font-light">
                  {config.romanNumeral} Flagship
                </p>
              </div>
              <div>
                <p className="text-[11px] font-sans uppercase tracking-[0.24em] text-primary-gold mb-1">
                  Architecture
                </p>
                <p className="text-sm text-brand-white font-light">
                  {featuredCake.tiersDisplay || `${featuredCake.tiers} Tiers`}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-sans uppercase tracking-[0.24em] text-primary-gold mb-1">
                  Guest Scale
                </p>
                <p className="text-sm text-brand-white font-light">{featuredCake.servings}</p>
              </div>
              <div>
                <p className="text-[11px] font-sans uppercase tracking-[0.24em] text-primary-gold mb-1">
                  Estimate
                </p>
                <p className="font-serif text-2xl text-primary-gold">
                  {featuredCake.priceDisplay}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2">
              <button
                type="button"
                onClick={() => openLightbox(featuredCake)}
                aria-label={`Preview full image of ${featuredCake.name}`}
                className="block w-full max-w-md mx-auto aspect-[3/4] overflow-hidden bg-[#181512] group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold"
              >
                <img
                  src={featuredCake.image}
                  alt={featuredCake.alt}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-103"
                />
              </button>
            </div>

            <div className="lg:col-span-4 order-3">
              <p className="text-xs font-sans uppercase tracking-[0.26em] text-champagne-gold mb-3">
                Curator&apos;s Spotlight
              </p>
              <h2 className="font-serif font-normal text-3xl sm:text-4xl text-brand-white leading-[1.12] mb-5">
                <Link
                  to={`/creations/${featuredCake.slug}`}
                  className="hover:text-primary-gold transition-colors"
                >
                  {featuredCake.name}
                </Link>
              </h2>
              <p className="text-base text-gray-300 font-light leading-relaxed mb-8">
                {featuredCake.summary || featuredCake.description}
              </p>
              <Link
                to={`/creations/${featuredCake.slug}`}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs sm:text-sm font-sans font-semibold tracking-[0.16em] uppercase transition-colors duration-200 min-h-[44px] group"
              >
                <span>View Details</span>
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ===================================================================
          SCENE 4: THE MATTE ATELIER PLINTHS (COMPLETE COLLECTION)
          Clean square plates resting in borderless matte #181512 surfaces
          =================================================================== */}
      <section
        id="complete-collection"
        aria-label={`${config.title} Complete Collection`}
        className="scroll-mt-24 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-20 sm:py-28 lg:py-32"
      >
        {/* Curated Editorial Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 sm:mb-20">
          <div>
            <p className="text-xs font-sans uppercase tracking-[0.26em] text-primary-gold mb-3">
              {activeOccasion ? activeOccasion.title : 'Archive'} &mdash; {config.romanNumeral}
            </p>
            <h2 className="font-serif font-normal text-3xl sm:text-5xl text-brand-white leading-tight">
              {activeOccasion ? activeOccasion.title : 'Complete'}{' '}
              <span className="italic text-primary-gold">Collection</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {activeOccasion && (
              <Link
                to={config.route}
                className="text-xs font-sans uppercase tracking-[0.18em] text-champagne-gold hover:text-primary-gold transition-colors"
              >
                All {config.title} &times;
              </Link>
            )}
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-champagne-gold/80">
              {filteredProducts.length === 0
                ? '00 Creations'
                : `${String((currentPage - 1) * pageSize + 1).padStart(2, '0')}–${String(
                    Math.min(currentPage * pageSize, totalItems)
                  ).padStart(2, '0')} of ${String(totalItems).padStart(2, '0')} Creations`}
            </p>
          </div>
        </div>

        {/* Empty Occasion Collection Handling */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 sm:py-24 max-w-2xl mx-auto text-center">
            <p className="text-xs font-sans uppercase tracking-[0.26em] text-primary-gold mb-4">
              Bespoke Commission
            </p>
            <h3 className="font-serif font-normal text-3xl sm:text-4xl text-brand-white mb-5 leading-tight">
              Individually Envisioned for Your Celebration
            </h3>
            <p className="font-sans text-base text-gray-300 leading-relaxed font-light mb-9 max-w-lg mx-auto">
              Every cake for this occasion is designed collaboratively around your theme, guest count, and venue style.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/custom-cake"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs sm:text-sm font-sans font-semibold tracking-[0.16em] uppercase transition-colors min-h-[44px] group"
              >
                <span>Request a Custom Cake</span>
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
              <Link
                to={config.route}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded border border-primary-gold/50 text-champagne-gold hover:bg-primary-gold/10 hover:border-primary-gold text-xs sm:text-sm font-sans font-medium tracking-[0.14em] uppercase transition-colors min-h-[44px]"
              >
                <span>View All {config.title} Cakes</span>
              </Link>
            </div>
          </div>
        ) : (
          <div>
            {/* Matte Atelier Plinths Grid — balanced rows across all collection sizes */}
            <div
              className={`grid grid-cols-1 ${
                paginatedProducts.length === 1
                  ? 'max-w-md'
                  : paginatedProducts.length % 4 === 0
                    ? 'sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-9'
                    : paginatedProducts.length === 5
                      ? 'sm:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-10'
                      : paginatedProducts.length % 2 === 0
                        ? 'sm:grid-cols-2 gap-10 lg:gap-12'
                        : 'sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12'
              }`}
            >
              {paginatedProducts.map((cake, idx) => {
                const fiveGridSpan =
                  paginatedProducts.length === 5
                    ? idx < 2
                      ? 'lg:col-span-3'
                      : 'lg:col-span-2'
                    : ''
                const isFourCol = paginatedProducts.length % 4 === 0

                return (
                  <article
                    key={cake.id}
                    className={`${fiveGridSpan} group flex flex-col justify-between bg-[#181512] ${
                      isFourCol ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
                    } transition-colors hover:bg-[#1E1A16]`}
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => openLightbox(cake)}
                        aria-label={`Preview ${cake.name} in Exhibition Lightbox`}
                        className="block w-full aspect-square overflow-hidden bg-[#141210] mb-5 sm:mb-6 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold"
                      >
                        <img
                          src={cake.image}
                          alt={cake.alt}
                          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-103"
                          loading="lazy"
                        />
                      </button>

                      <h3
                        className={`font-serif font-normal text-brand-white group-hover:text-primary-gold transition-colors mb-2 ${
                          isFourCol ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
                        }`}
                      >
                        <Link to={`/creations/${cake.slug}`}>
                          {cake.name}
                        </Link>
                      </h3>
                    </div>

                    <div className="flex items-baseline justify-between gap-4 pt-1">
                      <span className="font-serif text-base text-primary-gold">
                        {cake.priceDisplay}
                      </span>
                      <Link
                        to={`/creations/${cake.slug}`}
                        className="text-xs font-sans text-gray-400 hover:text-primary-gold transition-colors"
                      >
                        {cake.servings}
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <nav
                aria-label="Collection Pagination"
                className="pt-14 mt-16 sm:mt-24 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10"
              >
                <div className="text-xs font-mono text-gray-400">
                  Page {currentPage} of {totalPages} &bull; {totalItems} total creations
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage <= 1}
                    className="px-4 py-2.5 rounded border border-primary-gold/40 text-xs font-mono uppercase tracking-wider text-champagne-gold hover:text-brand-white hover:border-primary-gold disabled:opacity-30 disabled:pointer-events-none transition-colors min-h-[44px] cursor-pointer"
                  >
                    &larr; Previous
                  </button>

                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => goToPage(p)}
                        className={`min-w-[40px] min-h-[40px] rounded text-xs font-mono transition-colors cursor-pointer ${
                          p === currentPage
                            ? 'bg-primary-gold text-[#141210] font-semibold'
                            : 'border border-white/15 text-gray-300 hover:border-primary-gold'
                        }`}
                        aria-current={p === currentPage ? 'page' : undefined}
                      >
                        {p}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage >= totalPages}
                    className="px-4 py-2.5 rounded border border-primary-gold/40 text-xs font-mono uppercase tracking-wider text-champagne-gold hover:text-brand-white hover:border-primary-gold disabled:opacity-30 disabled:pointer-events-none transition-colors min-h-[44px] cursor-pointer"
                  >
                    Next &rarr;
                  </button>
                </div>
              </nav>
            )}
          </div>
        )}
      </section>

      {/* ===================================================================
          EXHIBITION LIGHTBOX / QUICK PREVIEW MODAL
          =================================================================== */}
      {quickViewCake && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-black/85"
          onClick={closeLightbox}
        >
          {/* Desktop Navigation Arrows */}
          {filteredProducts.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  prevLightbox()
                }}
                className="hidden md:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded bg-[#181512] hover:bg-primary-gold text-champagne-gold hover:text-[#141210] border border-primary-gold/50 items-center justify-center text-2xl transition-colors cursor-pointer"
                aria-label="Previous cake"
              >
                &#8249;
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  nextLightbox()
                }}
                className="hidden md:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded bg-[#181512] hover:bg-primary-gold text-champagne-gold hover:text-[#141210] border border-primary-gold/50 items-center justify-center text-2xl transition-colors cursor-pointer"
                aria-label="Next cake"
              >
                &#8250;
              </button>
            </>
          )}

          <div
            className="relative w-full max-w-4xl bg-[#181512] border border-primary-gold/30 rounded overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-3 right-3 z-30 w-10 h-10 rounded bg-[#141210]/90 hover:bg-primary-gold text-gray-200 hover:text-[#141210] border border-white/15 flex items-center justify-center text-lg transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              &times;
            </button>

            {/* Cake Photo Preview */}
            <div className="w-full md:w-1/2 relative bg-[#141210] flex items-center justify-center min-h-[240px] md:min-h-[420px] overflow-hidden">
              <img
                src={quickViewCake.image}
                alt={quickViewCake.alt}
                className="w-full h-full object-cover object-center max-h-[48vh] md:max-h-full"
              />
            </div>

            {/* Details Panel */}
            <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-primary-gold">
                    {quickViewCake.categoryLabel}
                  </span>
                  <span className="text-gray-500">&bull;</span>
                  <span className="text-xs text-gray-400 font-mono">
                    {quickViewCake.servings}
                  </span>
                </div>

                <h3 id="lightbox-title" className="font-serif text-2xl sm:text-3xl text-brand-white leading-snug mb-2">
                  {quickViewCake.name}
                </h3>

                <div className="text-primary-gold font-serif text-xl font-normal mb-3">
                  {quickViewCake.priceDisplay}{' '}
                  <span className="text-xs font-mono text-gray-400">
                    ({quickViewCake.tiersDisplay || `${quickViewCake.tiers} Tiers`})
                  </span>
                </div>

                <p className="font-sans text-xs sm:text-sm text-gray-300 leading-relaxed mb-5 font-light">
                  {quickViewCake.description}
                </p>

                {quickViewCake.flavorOptions && (
                  <div className="mb-5 pt-3 border-t border-white/10">
                    <span className="font-serif text-[11px] uppercase tracking-wider text-champagne-gold block mb-2">
                      Signature Flavour Pairings
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {quickViewCake.flavorOptions.map((f, i) => (
                        <span key={i} className="text-[11px] font-sans px-2.5 py-0.5 rounded bg-[#141210] border border-white/10 text-gray-300">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons & Mobile Navigation */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <Link
                    to={`/creations/${quickViewCake.slug}`}
                    onClick={closeLightbox}
                    className="flex-1 py-3 px-4 rounded bg-primary-gold text-[#141210] text-xs font-semibold uppercase tracking-wider text-center hover:bg-gold-highlight transition-colors min-h-[44px] flex items-center justify-center"
                  >
                    View Product Page &rarr;
                  </Link>
                  <Link
                    to="/custom-cake"
                    onClick={closeLightbox}
                    className="py-3 px-4 rounded border border-primary-gold/55 text-champagne-gold hover:text-brand-white text-xs font-semibold uppercase tracking-wider text-center hover:bg-primary-gold/10 transition-colors min-h-[44px] flex items-center justify-center"
                  >
                    Custom Request
                  </Link>
                </div>

                {filteredProducts.length > 1 && (
                  <div className="flex md:hidden items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={prevLightbox}
                      className="px-4 py-2 rounded border border-primary-gold/40 text-xs font-mono uppercase tracking-wider text-champagne-gold min-h-[40px]"
                    >
                      &larr; Prev
                    </button>
                    <button
                      type="button"
                      onClick={nextLightbox}
                      className="px-4 py-2 rounded border border-primary-gold/40 text-xs font-mono uppercase tracking-wider text-champagne-gold min-h-[40px]"
                    >
                      Next &rarr;
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
