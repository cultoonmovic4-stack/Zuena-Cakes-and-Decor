import { useCart } from '../context/useCart.js'
import { useState, useEffect } from 'react'
import { NavLink, Link, Outlet, useLocation } from 'react-router'
import AOS from 'aos'
import 'aos/dist/aos.css'
import goldTableSettingImg from '../assets/images/decor 1.jpg'

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/creations', label: 'Our Creations' },
  { to: '/custom-cake', label: 'Custom Cake' },
  { to: '/decorations', label: 'Decorations' },
]

const footerCakeLinks = [
  { to: '/creations', label: 'Our Creations' },
  { to: '/custom-cake', label: 'Custom Cake Requests' },
  { to: '/cart', label: 'Shopping Cart' },
]

const footerDecorLinks = [
  { to: '/decorations', label: 'Event Decorations' },
  { to: '/decorations/enquire', label: 'Decoration Enquiry' },
  { to: '/', label: 'Home' },
]

export default function PublicLayout() {
  const location = useLocation()
  const { totalCount } = useCart()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [prevPathname, setPrevPathname] = useState(location.pathname)
  const [showBackToTop, setShowBackToTop] = useState(false)

  // Automatically reset mobile menu on route change without useEffect cascading render
  if (prevPathname !== location.pathname) {
    setPrevPathname(location.pathname)
    setIsMobileMenuOpen(false)
  }

  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  // Initialize AOS scroll animations
  useEffect(() => {
    AOS.init({
      duration: 850,
      easing: 'ease-out-cubic',
      once: false,
      mirror: true,
      offset: 60,
    })
  }, [])

  // Refresh AOS positions and reset scroll on route changes (preserve smooth anchor scroll for sub-occasions)
  useEffect(() => {
    AOS.refresh()
    const isSubOccasionRoute = /^\/creations\/(birthday|wedding|graduation|kwanjula)\/[^/]+$/.test(
      location.pathname
    )
    if (!isSubOccasionRoute) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [location.pathname])

  // Track window scroll position for Back to Top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMobileMenuOpen])

  const mobileNavLinkClass = ({ isActive }) =>
    `flex items-center px-4 py-3 font-serif text-sm tracking-wide transition-colors ${
      isActive
        ? 'text-primary-gold'
        : 'text-gray-300 hover:text-gold-highlight'
    }`

  return (
    <div className="min-h-screen flex flex-col bg-dark-canvas text-brand-white font-sans">
      {/* Public Header Shell — Concept 4: Serif Editorial Minimal */}
      <header
        aria-label="Site Header"
        className="w-full bg-[#141210] border-b border-bronze/25 sticky top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo Brand Link */}
          <Link
            to="/"
            className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold rounded-xs"
            aria-label="Zuena Cakes & Decor Home"
          >
            <img
              src="/z.png"
              alt="Zuena Cakes & Decor Logo"
              className="h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation (>= 768px / md:) */}
          <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-7 lg:gap-9">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `py-1.5 font-serif text-sm lg:text-[15px] tracking-wide transition-colors ${
                    isActive
                      ? 'text-primary-gold border-b border-primary-gold'
                      : 'text-gray-300 hover:text-gold-highlight'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <span aria-hidden="true" className="h-4 w-[1px] bg-bronze/35" />

            {/* Unboxed Editorial Cart Link */}
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 py-1.5 font-serif text-sm lg:text-[15px] tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold rounded-xs ${
                  isActive
                    ? 'text-primary-gold border-b border-primary-gold'
                    : 'text-gray-300 hover:text-gold-highlight'
                }`
              }
              aria-label={`Shopping Cart, ${totalCount} items`}
            >
              <svg aria-hidden="true" className="w-4 h-4 text-primary-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span>Cart</span>
              <span className="text-[11px] font-mono text-primary-gold">({totalCount})</span>
            </NavLink>
          </nav>

          {/* Mobile Right Controls (< 768px): Unboxed Cart + Menu Toggle */}
          <div className="flex items-center gap-4 md:hidden">
            <Link
              to="/cart"
              className="inline-flex items-center gap-1 py-1.5 text-xs text-gray-300 hover:text-primary-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold"
              aria-label={`Shopping Cart, ${totalCount} items`}
            >
              <svg aria-hidden="true" className="w-4 h-4 text-primary-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="text-[11px] font-mono text-primary-gold">({totalCount})</span>
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 text-gray-300 hover:text-primary-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold cursor-pointer"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-menu"
            >
              {isMobileMenuOpen ? (
                <svg aria-hidden="true" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg aria-hidden="true" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <nav
            id="mobile-navigation-menu"
            aria-label="Mobile Navigation"
            className="md:hidden bg-[#181614] border-b border-bronze/25 px-3 py-3 space-y-1"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={closeMobileMenu}
                className={mobileNavLinkClass}
              >
                {({ isActive }) => (
                  <span className="inline-flex items-center gap-2.5">
                    {isActive && (
                      <span aria-hidden="true" className="w-3.5 h-[1.5px] bg-primary-gold inline-block" />
                    )}
                    <span>{link.label}</span>
                  </span>
                )}
              </NavLink>
            ))}
            <NavLink
              to="/cart"
              onClick={closeMobileMenu}
              className={mobileNavLinkClass}
            >
              {({ isActive }) => (
                <span className="inline-flex items-center gap-2.5">
                  {isActive && (
                    <span aria-hidden="true" className="w-3.5 h-[1.5px] bg-primary-gold inline-block" />
                  )}
                  <span>Cart ({totalCount})</span>
                </span>
              )}
            </NavLink>
          </nav>
        )}
      </header>

      {/* Main Public Content Area */}
      <main className="flex-1 w-full">
        <Outlet />
      </main>

      {/* Public Footer — Split Atrium Stage (Borderless Scene 03) */}
      <footer
        aria-label="Site Footer"
        className="w-full bg-[#141210] text-brand-white border-t border-bronze/20 font-sans overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Wing: Solid Dark Atelier Statement & Borderless Contact Ledger */}
          <div className="lg:col-span-6 px-5 sm:px-10 lg:px-14 xl:px-20 py-12 sm:py-16 flex flex-col justify-between gap-10">
            <div data-aos="fade-up">
              <Link
                to="/"
                aria-label="Zuena Cakes & Decor Home"
                className="inline-block mb-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold rounded"
              >
                <img
                  src="/z.png"
                  alt="Zuena Cakes & Decor Logo"
                  className="h-12 sm:h-14 w-auto object-contain block"
                />
              </Link>
              <p className="font-serif font-normal text-2xl sm:text-3xl text-brand-white leading-snug max-w-md">
                Making Kampala&rsquo;s celebrations sweeter since 2014.{' '}
                <span className="text-primary-gold">
                  Custom cakes and decorations for all occasions.
                </span>
              </p>
            </div>

            <div data-aos="fade-up" data-aos-delay="80">
              <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-gold mb-4">
                Atelier &amp; Enquiries
              </h2>
              <dl className="space-y-3 text-xs sm:text-sm max-w-md">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-gray-400 font-normal">Location</dt>
                  <dd className="text-brand-white text-right">Kiwatule Rd, Kampala, Uganda</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-gray-400 font-normal">Telephone</dt>
                  <dd className="text-right">
                    <a
                      href="tel:+256705100010"
                      className="text-champagne-gold hover:text-gold-highlight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold rounded"
                    >
                      +256 705 100 010
                    </a>
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-gray-400 font-normal">Email</dt>
                  <dd className="text-right">
                    <a
                      href="mailto:info@zuenacakes.com"
                      className="text-champagne-gold hover:text-gold-highlight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold rounded"
                    >
                      info@zuenacakes.com
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Wing: Atmospheric Candlelit Table Backdrop & Navigation */}
          <div className="lg:col-span-6 relative px-5 sm:px-10 lg:px-14 xl:px-20 py-12 sm:py-16 flex flex-col justify-between gap-10 overflow-hidden bg-[#181512]">
            <img
              src={goldTableSettingImg}
              alt="Candlelit reception table setting with gold-rimmed glass chargers and florals"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-25 pointer-events-none select-none"
            />
            <div
              aria-hidden="true"
              className="hidden lg:block absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-[#141210] to-transparent pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="lg:hidden absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-[#141210] to-transparent pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#141210]/95 via-[#141210]/65 to-[#141210]/80 pointer-events-none"
            />

            <div
              data-aos="fade-up"
              data-aos-delay="120"
              className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-8 pt-1"
            >
              <nav aria-label="Footer Celebration Cakes Navigation">
                <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-gold mb-4">
                  Celebration Cakes
                </h2>
                <ul className="space-y-2.5 text-xs sm:text-sm">
                  {footerCakeLinks.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="text-gray-200 hover:text-gold-highlight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold rounded py-0.5 inline-block"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label="Footer Event Styling Navigation">
                <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-gold mb-4">
                  Event Styling &amp; Decor
                </h2>
                <ul className="space-y-2.5 text-xs sm:text-sm">
                  {footerDecorLinks.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="text-gray-200 hover:text-gold-highlight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold rounded py-0.5 inline-block"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="relative z-10 text-xs text-gray-300 space-y-2">
              <p className="font-serif italic text-champagne-gold">
                Artisanal Bakery &amp; Event Atelier &bull; Kampala
              </p>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                &copy; 2026 Zuena Cakes &amp; Decor. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Back to Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-[60] w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#141210] border border-primary-gold/70 text-primary-gold hover:bg-primary-gold hover:text-[#141210] shadow-lg flex items-center justify-center transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#141210] ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <svg
          aria-hidden="true"
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.75}
            d="M5 15l7-7 7 7"
          />
        </svg>
      </button>
    </div>
  )
}
