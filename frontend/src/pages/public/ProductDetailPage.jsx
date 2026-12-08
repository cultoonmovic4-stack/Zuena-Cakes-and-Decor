import { useState, useMemo, useEffect } from 'react'
import { useParams, Link } from 'react-router'
import { cakeProducts } from '../../data/creationsData'
import { useCart } from '../../context/useCart.js'

export default function ProductDetailPage() {
  const { slug } = useParams()
  const { addToCart, totalCount } = useCart()

  // Find exact product matching the URL slug
  const product = useMemo(() => {
    return cakeProducts.find((cake) => cake.slug === slug)
  }, [slug])

  // Determine starting price (minimum across available tier options)
  const startingPriceUgx = useMemo(() => {
    if (!product || !product.tierConfig || product.tierConfig.length === 0) return 0
    return Math.min(...product.tierConfig.map((t) => t.price))
  }, [product])

  const startingPriceFormatted = useMemo(() => {
    return `UGX ${startingPriceUgx.toLocaleString()}`
  }, [startingPriceUgx])

  // Find default tier index: match the cake's primary base tiers if possible, else middle or 0
  const initialTierIdx = useMemo(() => {
    if (!product || !product.tierConfig) return 0
    const matchIdx = product.tierConfig.findIndex((t) => t.tiers === product.tiers)
    return matchIdx >= 0 ? matchIdx : Math.floor(product.tierConfig.length / 2)
  }, [product])

  // State initialization
  const [prevSlug, setPrevSlug] = useState(slug)
  const [selectedTierIdx, setSelectedTierIdx] = useState(initialTierIdx)
  const [selectedFlavor, setSelectedFlavor] = useState(
    product?.flavorOptions?.[0] || 'Madagascar Bourbon Vanilla'
  )
  const [eventDate, setEventDate] = useState('')
  const [customerNotes, setCustomerNotes] = useState('')
  const [addedNotification, setAddedNotification] = useState(false)

  // Reset configuration state during render when slug changes (standard React 19 pattern)
  if (prevSlug !== slug) {
    setPrevSlug(slug)
    const matchIdx = product?.tierConfig?.findIndex((t) => t.tiers === product.tiers) ?? 0
    setSelectedTierIdx(matchIdx >= 0 ? matchIdx : 0)
    setSelectedFlavor(product?.flavorOptions?.[0] || 'Madagascar Bourbon Vanilla')
    setEventDate('')
    setCustomerNotes('')
    setAddedNotification(false)
  }

  // Scroll to top on slug change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [slug])

  // Curator's Pairings: 2–3 related creations from same or complementary category
  const relatedPairings = useMemo(() => {
    if (!product) return []
    const sameCategory = cakeProducts.filter(
      (cake) => cake.id !== product.id && cake.category === product.category
    )
    const otherCategories = cakeProducts.filter(
      (cake) => cake.id !== product.id && cake.category !== product.category
    )
    return [...sameCategory, ...otherCategories].slice(0, 3)
  }, [product])

  // If slug does not match any known creation, display an elegant editorial 404 state
  if (!product) {
    return (
      <div className="w-full bg-dark-canvas text-brand-white font-sans py-20 px-4 sm:px-6 lg:px-8 min-h-[70vh] flex items-center justify-center">
        <div className="max-w-xl mx-auto text-center bg-[#181512] p-10 sm:p-14">
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-primary-gold block mb-3 font-semibold">
            Zuena Atelier Archive
          </span>
          <h1 className="font-serif font-normal text-3xl sm:text-4xl text-brand-white mb-4">
            Creation Not Found
          </h1>
          <p className="font-sans text-sm text-gray-300 leading-relaxed max-w-md mx-auto mb-8 font-normal">
            The confection you are searching for is unavailable, has been archived, or the link may be outdated. Explore our active collections or discuss a custom commission.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/creations"
              className="w-full sm:w-auto px-8 py-3.5 rounded bg-primary-gold text-dark-canvas text-xs font-semibold uppercase tracking-wider hover:bg-gold-highlight transition-all text-center"
            >
              Explore Our Creations &rarr;
            </Link>
            <Link
              to="/custom-cake"
              className="w-full sm:w-auto px-6 py-3.5 rounded border border-bronze/50 text-gray-300 hover:text-white hover:border-primary-gold/60 text-xs font-medium uppercase tracking-wider transition-colors text-center"
            >
              Custom Cake Consultation
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // Active tier configuration
  const currentTierConfig = product.tierConfig[selectedTierIdx] || product.tierConfig[0]
  const currentPriceUgx = currentTierConfig?.price || product.basePriceUgx
  const currentPriceFormatted = `UGX ${currentPriceUgx.toLocaleString()}`

  // Tier photography fallback: Use verified tier image if present; otherwise fallback to master hero
  const activeImage = currentTierConfig?.image || product.image

  // Handle Add to Order
  const handleAddToOrder = (e) => {
    e.preventDefault()

    const cartItem = {
      id: `${product.id}-${currentTierConfig.tiers}-${encodeURIComponent(selectedFlavor)}-${Date.now()}`,
      productId: product.id,
      slug: product.slug,
      title: product.name,
      tierCount: currentTierConfig.tiers,
      tierLabel: `${currentTierConfig.tiers} ${currentTierConfig.tiers === 1 ? 'Tall Tier' : 'Tiers'}`,
      guests: currentTierConfig.guests,
      flavor: selectedFlavor,
      eventDate: eventDate.trim() || undefined,
      specialNote: customerNotes.trim() || undefined,
      quantity: 1,
      priceUGX: currentPriceUgx,
      priceFormatted: currentPriceFormatted,
      image: activeImage,
      imageAlt: `${product.name} — ${currentTierConfig.tiers} Tiers`,
    }

    addToCart(cartItem)
    setAddedNotification(true)
  }

  return (
    <div className="w-full bg-dark-canvas text-brand-white font-sans selection:bg-primary-gold selection:text-dark-canvas">
      {/* ===================================================================
          SCENE 1: THE MATTE GALLERY PRELUDE
          Symmetric title above a joined matte slate & unobstructed cake plate
          =================================================================== */}
      <section className="w-full bg-dark-canvas py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <p className="text-xs font-sans uppercase tracking-[0.26em] text-champagne-gold mb-4">
              {product.categoryLabel}
            </p>
            <h1 className="font-serif font-normal text-4xl sm:text-5xl lg:text-6xl text-brand-white leading-[1.08] mb-4">
              {product.name}
            </h1>
            <p className="font-serif text-xl sm:text-2xl text-primary-gold">
              Starting from {startingPriceFormatted}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[#181512]">
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
              <div>
                <p className="text-xs font-sans uppercase tracking-[0.24em] text-primary-gold mb-4">
                  Atelier Summary
                </p>
                <p className="text-base text-gray-300 font-light leading-relaxed mb-8">
                  {product.summary || product.description}
                </p>

                <div className="space-y-3 pt-6 border-t border-white/10 text-sm text-gray-300 font-light mb-9">
                  <p>
                    <span className="text-champagne-gold mr-2">Scale:</span>
                    {product.servings} ({product.tierConfig.length} options)
                  </p>
                  <p>
                    <span className="text-champagne-gold mr-2">Finish:</span>
                    {product.cakeType}
                  </p>
                  <p>
                    <span className="text-champagne-gold mr-2">Notice:</span>
                    Minimum {product.leadTime}
                  </p>
                </div>
              </div>

              <a
                href="#make-it-yours"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('make-it-yours')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs sm:text-sm font-sans font-semibold tracking-[0.16em] uppercase transition-colors duration-200 min-h-[44px] self-start group cursor-pointer"
              >
                <span>Personalize This Cake</span>
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-y-0.5">
                  &darr;
                </span>
              </a>
            </div>

            <div className="lg:col-span-6 aspect-[4/5] lg:aspect-auto min-h-[380px] overflow-hidden bg-[#141210]">
              <img
                key={activeImage}
                src={activeImage}
                alt={product.alt}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SCENE 2: THE QUIET LEDGER SHEET (ATELIER SPECIFICATIONS)
          Clean horizontal ledger rows with generous vertical breathing space
          =================================================================== */}
      <section
        aria-label="Atelier Specifications & Craftsmanship"
        className="w-full bg-[#141210] py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-12"
      >
        <div className="max-w-5xl mx-auto">
          <div className="mb-14 sm:mb-20">
            <p className="text-xs font-sans uppercase tracking-[0.26em] text-primary-gold mb-3">
              Atelier Craftsmanship
            </p>
            <h2 className="font-serif font-normal text-3xl sm:text-5xl text-brand-white leading-tight">
              The <span className="italic text-primary-gold">Specifications</span>
            </h2>
          </div>

          <div className="divide-y divide-white/10">
            <div className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline">
              <p className="md:col-span-4 text-xs font-sans uppercase tracking-[0.22em] text-champagne-gold">
                <span className="font-mono text-primary-gold/75 mr-3">01</span>
                Architecture
              </p>
              <p className="md:col-span-8 text-base text-gray-200 font-light leading-relaxed">
                {product.dimensions}
              </p>
            </div>

            <div className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline">
              <p className="md:col-span-4 text-xs font-sans uppercase tracking-[0.22em] text-champagne-gold">
                <span className="font-mono text-primary-gold/75 mr-3">02</span>
                Advance Notice
              </p>
              <p className="md:col-span-8 text-base text-gray-200 font-light leading-relaxed">
                Minimum {product.leadTime}, subject to studio availability.
              </p>
            </div>

            <div className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline">
              <p className="md:col-span-4 text-xs font-sans uppercase tracking-[0.22em] text-champagne-gold">
                <span className="font-mono text-primary-gold/75 mr-3">03</span>
                Dietary &amp; Allergens
              </p>
              <p className="md:col-span-8 text-base text-gray-200 font-light leading-relaxed">
                {product.allergens}
              </p>
            </div>

            <div className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline">
              <p className="md:col-span-4 text-xs font-sans uppercase tracking-[0.22em] text-champagne-gold">
                <span className="font-mono text-primary-gold/75 mr-3">04</span>
                Venue Delivery
              </p>
              <p className="md:col-span-8 text-base text-gray-200 font-light leading-relaxed">
                White-glove delivery and venue setup across Kampala and surrounding areas.
              </p>
            </div>

            {product.highlights && product.highlights.length > 0 && (
              <div className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start">
                <p className="md:col-span-4 text-xs font-sans uppercase tracking-[0.22em] text-champagne-gold pt-1">
                  <span className="font-mono text-primary-gold/75 mr-3">05</span>
                  Signature Details
                </p>
                <ul className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-gray-300 font-light">
                  {product.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-primary-gold">&mdash;</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ===================================================================
          SCENE 3: THE CHIAROSCURO TIER ROOM (MAKE IT YOURS CONFIGURATOR)
          Live tier switcher left, 2x2 flavour pairing & reservation right
          =================================================================== */}
      <section
        id="make-it-yours"
        aria-label="Make It Yours Configurator"
        className="scroll-mt-24 w-full bg-[#141210] py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-12"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Live Tier Preview & Scale Selector */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#181512] mb-6">
              <img
                key={activeImage}
                src={activeImage}
                alt={product.alt}
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div
              className={`grid grid-cols-1 gap-3 ${
                product.tierConfig.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
              }`}
            >
              {product.tierConfig.map((tier, idx) => {
                const isSelected = selectedTierIdx === idx
                return (
                  <button
                    key={tier.tiers}
                    type="button"
                    onClick={() => setSelectedTierIdx(idx)}
                    className={`py-3.5 px-4 rounded border text-center transition-colors cursor-pointer min-h-[44px] ${
                      isSelected
                        ? 'border-primary-gold bg-primary-gold/10 text-primary-gold'
                        : 'border-white/15 bg-[#181512] text-gray-300 hover:border-primary-gold/50'
                    }`}
                  >
                    <span className="block font-serif text-base text-brand-white">
                      {tier.tiers} {tier.tiers === 1 ? 'Tier' : 'Tiers'}
                    </span>
                    <span className="block text-[11px] text-gray-400 mt-0.5">{tier.guests}</span>
                    <span className="block text-xs font-serif text-primary-gold mt-1">
                      UGX {tier.price.toLocaleString()}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right: Bespoke Form (2x2 Flavour Grid, Celebration Inputs, Action) */}
          <form onSubmit={handleAddToOrder} className="lg:col-span-6 space-y-7">
            <div>
              <p className="text-xs font-sans uppercase tracking-[0.26em] text-primary-gold mb-2">
                Configure &amp; Reserve
              </p>
              <h2 className="font-serif font-normal text-3xl sm:text-4xl text-brand-white">
                Make It <span className="italic text-primary-gold">Yours</span>
              </h2>
              <p className="font-serif text-2xl text-primary-gold mt-2">
                {currentPriceFormatted}{' '}
                <span className="text-xs font-sans text-gray-400 ml-2">
                  ({currentTierConfig?.tiers} {currentTierConfig?.tiers === 1 ? 'Tall Tier' : 'Tiers'} &middot; {currentTierConfig?.guests})
                </span>
              </p>
            </div>

            {/* 2x2 Signature Flavour Grid */}
            <div>
              <p className="text-xs font-sans uppercase tracking-[0.2em] text-champagne-gold mb-3">
                Signature Flavour
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.flavorOptions.map((flavor) => {
                  const isSelected = selectedFlavor === flavor
                  return (
                    <button
                      key={flavor}
                      type="button"
                      onClick={() => setSelectedFlavor(flavor)}
                      className={`p-3.5 rounded border text-left text-xs sm:text-sm leading-snug transition-colors cursor-pointer min-h-[44px] h-full flex items-center ${
                        isSelected
                          ? 'border-primary-gold bg-primary-gold/10 text-brand-white'
                          : 'border-white/15 bg-[#181512] text-gray-300 hover:border-primary-gold/50'
                      }`}
                    >
                      {flavor}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Event Date & Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="event-date" className="block text-xs font-sans uppercase tracking-[0.18em] text-champagne-gold mb-2">
                  Target Event Date
                </label>
                <input
                  id="event-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full bg-[#181512] border border-white/15 focus:border-primary-gold rounded px-4 py-3 text-sm text-brand-white min-h-[44px] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="customer-notes" className="block text-xs font-sans uppercase tracking-[0.18em] text-champagne-gold mb-2">
                  Inscription / Notes
                </label>
                <input
                  id="customer-notes"
                  type="text"
                  value={customerNotes}
                  onChange={(e) => setCustomerNotes(e.target.value)}
                  placeholder="Monogram, message or allergy note"
                  className="w-full bg-[#181512] border border-white/15 focus:border-primary-gold rounded px-4 py-3 text-sm text-brand-white placeholder-gray-500 min-h-[44px] focus:outline-none"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 px-7 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs sm:text-sm font-sans font-semibold uppercase tracking-[0.16em] min-h-[48px] transition-colors cursor-pointer"
            >
              Add to Order Request &bull; {currentPriceFormatted}
            </button>

            {/* Confirmation Feedback */}
            {addedNotification && (
              <div className="bg-[#181512] border border-primary-gold/50 p-6 rounded space-y-4">
                <div>
                  <p className="font-serif text-lg text-primary-gold mb-1">
                    Added to Celebration Request
                  </p>
                  <p className="text-xs text-gray-300 font-light">
                    {product.name} ({currentTierConfig?.tiers} {currentTierConfig?.tiers === 1 ? 'Tier' : 'Tiers'}) at {currentPriceFormatted}.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/cart"
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs font-semibold uppercase tracking-[0.14em] transition-colors min-h-[44px]"
                  >
                    View Cart ({totalCount}) &rarr;
                  </Link>
                  <button
                    type="button"
                    onClick={() => setAddedNotification(false)}
                    className="px-5 py-2.5 rounded border border-white/20 text-gray-300 hover:text-brand-white text-xs uppercase tracking-[0.14em] min-h-[44px] cursor-pointer"
                  >
                    Configure Another
                  </button>
                </div>
              </div>
            )}

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-gray-400 font-light">
              <span>Provisional quote; timing &amp; toppers confirmed before baking.</span>
              <Link to="/custom-cake" className="text-primary-gold hover:text-gold-highlight transition-colors shrink-0">
                Request custom adjustment &rarr;
              </Link>
            </div>
          </form>
        </div>
      </section>

      {/* ===================================================================
          SCENE 4: THE CENTERED EXHIBITION FINALE (CURATOR'S PAIRINGS)
          =================================================================== */}
      <section
        aria-label="Complementary Creations"
        className="w-full bg-[#181512] py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-12"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
            <p className="text-xs font-sans uppercase tracking-[0.28em] text-primary-gold mb-3">
              Curator&apos;s Selection
            </p>
            <h2 className="font-serif font-normal text-3xl sm:text-5xl text-brand-white">
              Complementary <span className="italic text-primary-gold">Creations</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 mb-16">
            {relatedPairings.map((pairing) => {
              const pairMinPrice = pairing.tierConfig?.length
                ? Math.min(...pairing.tierConfig.map((t) => t.price))
                : pairing.basePriceUgx
              return (
                <Link
                  key={pairing.id}
                  to={`/creations/${pairing.slug}`}
                  className="group block text-center"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#141210] mb-5">
                    <img
                      src={pairing.image}
                      alt={pairing.name}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-103"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="font-serif font-normal text-xl text-brand-white group-hover:text-primary-gold transition-colors mb-1">
                    {pairing.name}
                  </h3>
                  <p className="font-serif text-base text-primary-gold">
                    UGX {pairMinPrice.toLocaleString()}
                  </p>
                </Link>
              )
            })}
          </div>

          <div className="text-center">
            <Link
              to="/creations"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded border border-primary-gold/55 text-champagne-gold hover:bg-primary-gold hover:text-[#141210] text-xs font-sans font-medium uppercase tracking-[0.16em] transition-colors min-h-[44px]"
            >
              <span>Browse Full Creations Archive</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
