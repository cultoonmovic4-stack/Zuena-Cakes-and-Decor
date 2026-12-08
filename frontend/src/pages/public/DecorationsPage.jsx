import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router'
import decoration0Img from '../../assets/images/decoration0.jpg'
import decoration1Img from '../../assets/images/decoration1.jpg'
import decoration2Img from '../../assets/images/decoration2.jpg'
import decoration4Img from '../../assets/images/decoration4.jpg'
import decoration5Img from '../../assets/images/decoration5.jpg'
import decoration6Img from '../../assets/images/decoration6.jpg'
import decoration7Img from '../../assets/images/decoration7.jpg'
import decoration8Img from '../../assets/images/decoration8.jpg'
import decoration9Img from '../../assets/images/decoration9.jpg'
import decoration110Img from '../../assets/images/decoration110.jpg'

const portfolioStudies = [
  // Bridal & Reception Halls
  {
    id: 'decoration-5',
    chapter: 'bridal',
    occasionParam: 'Wedding Reception',
    categoryTag: 'Bridal Stage',
    title: 'Forest Velvet & Fluted Arch Stage',
    venueType: 'Indoor Ballroom or Reception Hall',
    summary:
      'Blush-cream fluted arches draped in soft ivory voile against deep forest-green velvet with white hydrangea meadows.',
    image: decoration5Img,
    alt: 'Botanical emerald and blush-cream multi-arch stage against deep forest-green velvet drapery with curved ivory sofa',
  },
  {
    id: 'decoration-8',
    chapter: 'bridal',
    occasionParam: 'Wedding Reception',
    categoryTag: 'Waterfront Ceremony',
    title: 'Lakeside Double-Arch Floral Altar',
    venueType: 'Lakeside Pavilion',
    summary:
      'Sunlit open-air pavilion dressed in billowing white voile framing a concentric floral ring altar overlooking the water.',
    image: decoration8Img,
    alt: 'Lakeside wedding ceremony pavilion with sheer white drapery and double-arch white floral altar',
  },
  {
    id: 'decoration-2',
    chapter: 'bridal',
    occasionParam: 'Wedding Reception',
    categoryTag: 'Sweetheart Stage',
    title: 'Sculptural Wave-Panel Bridal Dais',
    venueType: 'Evening Reception Hall',
    summary:
      'Layered architectural wave panels with soft ambient backlighting, crystal chandeliers, and a mirrored sweetheart table.',
    image: decoration2Img,
    alt: 'Sculptural wave-paneled bridal stage with soft blue backlighting and mirrored sweetheart table',
  },

  // Kwanjula & Cultural Ceremonies
  {
    id: 'decoration-110',
    chapter: 'kwanjula',
    occasionParam: 'Kwanjula / Introduction',
    categoryTag: 'Cultural Craft',
    title: 'Woven Raffia & Terracotta Stage',
    venueType: 'Traditional Pavilion or Marquee',
    summary:
      'Handwoven Ugandan raffia baskets across warm terracotta drapery with carved woodwork, clay pottery, and amber florals.',
    image: decoration110Img,
    alt: 'Cultural stage backdrop styled with woven raffia baskets, terracotta drapery, warm neon script, and Kitenge fabric',
  },
  {
    id: 'decoration-4',
    chapter: 'kwanjula',
    occasionParam: 'Kwanjula / Introduction',
    categoryTag: 'Stage + Cake Pairing',
    title: 'Blush & Burgundy Arch Stage',
    venueType: 'Garden or Homestead Lawn',
    summary:
      'Recessed blush arches against burgundy pleated drapery paired with a colour-matched two-tier cake on a gold pedestal.',
    image: decoration4Img,
    alt: 'Outdoor Kukyala and Kwanjula multi-arch stage in blush and burgundy with coordinated two-tier cake on a gold pedestal',
  },
  {
    id: 'decoration-6',
    chapter: 'kwanjula',
    occasionParam: 'Kwanjula / Introduction',
    categoryTag: 'Garden Introduction',
    title: 'Emerald Ombre & Gold Arch Stage',
    venueType: 'Outdoor Marquee',
    summary:
      'Emerald-to-champagne ombre backdrop framed by gilded arches, vibrant sunflower meadows, and custom couple signage.',
    image: decoration6Img,
    alt: 'Garden Introduction ceremony stage with emerald ombre backdrop, gold arches, and sunflowers',
  },

  // Outdoor & Bespoke Installations
  {
    id: 'decoration-9',
    chapter: 'bespoke',
    occasionParam: 'Milestone Celebration',
    categoryTag: 'Welcome Monolith',
    title: 'Storybook Pillar Welcome Walkway',
    venueType: 'Venue Entrance or Garden Lawn',
    summary:
      'Seven architectural white pillars personalized with couple portraits, love-story chapters, and peach rose meadows.',
    image: decoration9Img,
    alt: 'Seven white architectural pillars spelling Welcome To Our Wedding with couple photos and peach roses',
  },
  {
    id: 'decoration-1',
    chapter: 'bespoke',
    occasionParam: 'Milestone Celebration',
    categoryTag: 'Botanical Lounge',
    title: 'Emerald Canopy & Woven Basket Pavilion',
    venueType: 'Garden Tent',
    summary:
      'Emerald and ivory ceiling drapery accented with suspended woven basket planters and a curved boucle lounge sofa.',
    image: decoration1Img,
    alt: 'Emerald green and white draped garden pavilion with hanging woven basket planters and curved white lounge sofa',
  },
  {
    id: 'decoration-0',
    chapter: 'bespoke',
    occasionParam: 'Wedding Reception',
    categoryTag: 'Architectural Lawn',
    title: 'Marble & Gold Frame Garden Stage',
    venueType: 'Open-Air Estate Lawn',
    summary:
      'Angled white and marble architectural panels paired with open geometric gold frames and teak lounge seating.',
    image: decoration0Img,
    alt: 'Outdoor architectural wedding stage with angled white and marble panels, gold frames, and teak lounge seating',
  },

  // Hero Flagship Reference (Included in Lightbox sequence)
  {
    id: 'decoration-7',
    chapter: 'bridal',
    occasionParam: 'Wedding Reception',
    categoryTag: 'Bridal Ballroom',
    title: 'Wisteria Cloud & Chandelier Hall',
    venueType: 'Grand Indoor Ballroom',
    summary:
      'An overhead canopy of pastel wisteria traversed by a glowing serpentine chandelier and classical arched stage paneling.',
    image: decoration7Img,
    alt: 'Grand reception hall with suspended pastel wisteria ceiling installation and serpentine LED chandelier',
  },
]

const CHAPTER_SECTIONS = [
  {
    id: 'chapter-bridal',
    num: '01',
    ariaLabel: 'Bridal and Reception Halls Chapter',
    title: 'Bridal & Reception Halls',
    line: 'Architectural stages, ceiling drapery, and candlelit tablescapes.',
    enquireTo: '/decorations/enquire?occasion=Wedding%20Reception',
    enquireLabel: 'Enquire Bridal',
    studies: portfolioStudies.filter((s) => s.chapter === 'bridal').slice(0, 3),
  },
  {
    id: 'chapter-kwanjula',
    num: '02',
    ariaLabel: 'Kwanjula and Cultural Ceremonies Chapter',
    title: 'Kwanjula & Cultural Ceremonies',
    line: 'Regal ceremonial stages honouring Ugandan heritage and paired cake styling.',
    enquireTo: '/decorations/enquire?occasion=Kwanjula%20%2F%20Introduction',
    enquireLabel: 'Enquire Kwanjula',
    studies: portfolioStudies.filter((s) => s.chapter === 'kwanjula').slice(0, 3),
  },
  {
    id: 'chapter-bespoke',
    num: '03',
    ariaLabel: 'Outdoor and Bespoke Installations Chapter',
    title: 'Outdoor & Bespoke Installations',
    line: 'Welcome monolith walkways, garden lounges, and open-air pavilions.',
    enquireTo: '/decorations/enquire?occasion=Milestone%20Celebration',
    enquireLabel: 'Enquire Outdoor',
    studies: portfolioStudies.filter((s) => s.chapter === 'bespoke').slice(0, 3),
  },
]

export default function DecorationsPage() {
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [isZoomed, setIsZoomed] = useState(false)

  const openLightbox = useCallback((studyId) => {
    const idx = portfolioStudies.findIndex((item) => item.id === studyId)
    if (idx !== -1) {
      setIsZoomed(false)
      setLightboxIndex(idx)
    }
  }, [])

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null)
    setIsZoomed(false)
  }, [])

  const showPrevImage = useCallback(() => {
    setIsZoomed(false)
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + portfolioStudies.length) % portfolioStudies.length
    )
  }, [])

  const showNextImage = useCallback(() => {
    setIsZoomed(false)
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % portfolioStudies.length
    )
  }, [])

  useEffect(() => {
    if (lightboxIndex === null) return
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox()
      else if (e.key === 'ArrowLeft') showPrevImage()
      else if (e.key === 'ArrowRight') showNextImage()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [lightboxIndex, closeLightbox, showPrevImage, showNextImage])

  const activeLightboxStudy =
    lightboxIndex !== null ? portfolioStudies[lightboxIndex] : null

  return (
    <div className="w-full bg-[#141210] text-brand-white font-sans selection:bg-primary-gold selection:text-dark-canvas overflow-x-hidden">
      {/* ===================================================================
          1. OPENING SCENE: THE EXHIBITION LEDGER
          Full-bleed wisteria hall stage with balanced vertical air & chapter index
          =================================================================== */}
      <section
        aria-label="Event Styling Opening"
        className="relative w-full min-h-[calc(100svh-5rem)] flex items-center bg-[#141210] px-4 sm:px-6 lg:px-12 py-16 sm:py-24 lg:py-28 overflow-hidden"
      >
        <img
          src={decoration7Img}
          alt="Grand reception hall with suspended pastel wisteria ceiling installation and serpentine chandelier"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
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
          {/* Left Column: Monumental Typography & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <p className="text-xs font-sans uppercase tracking-[0.28em] text-primary-gold mb-4">
              The Scenic Portfolio
            </p>

            <h1 className="font-serif font-normal text-4xl sm:text-6xl lg:text-7xl text-brand-white leading-[1.06] tracking-tight mb-6">
              Event <span className="italic text-primary-gold font-normal">Decorations</span>
            </h1>

            <p className="text-base sm:text-lg text-gray-200 font-light leading-relaxed max-w-lg mb-9">
              Atmospheres thoughtfully composed for meaningful celebrations&mdash;from grand reception stages to intimate ceremonies.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#styling-chapters"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('styling-chapters')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs sm:text-sm font-sans font-semibold tracking-[0.16em] uppercase transition-colors duration-200 min-h-[44px] cursor-pointer group"
              >
                <span>Explore Lookbook</span>
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-y-0.5">
                  &darr;
                </span>
              </a>

              <Link
                to="/decorations/enquire"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded border border-primary-gold/55 text-champagne-gold hover:bg-primary-gold/10 hover:border-primary-gold text-xs sm:text-sm font-sans font-medium tracking-[0.14em] uppercase transition-colors duration-200 min-h-[44px]"
              >
                Request Consultation
              </Link>
            </div>
          </div>

          {/* Right Column: Quiet Styling Chapters Index */}
          <div className="lg:col-span-5 lg:justify-self-end w-full max-w-sm lg:pl-8 lg:border-l lg:border-primary-gold/25">
            <p className="text-[11px] font-sans uppercase tracking-[0.26em] text-champagne-gold mb-5">
              Styling Chapters
            </p>
            <ul className="space-y-4">
              {[
                { num: '01', label: 'Bridal & Reception Halls', target: 'chapter-bridal' },
                { num: '02', label: 'Kwanjula & Cultural Ceremonies', target: 'chapter-kwanjula' },
                { num: '03', label: 'Outdoor & Bespoke Installations', target: 'chapter-bespoke' },
              ].map((ch) => (
                <li key={ch.num}>
                  <a
                    href={`#${ch.target}`}
                    onClick={(e) => {
                      e.preventDefault()
                      document.getElementById(ch.target)?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="flex items-baseline justify-between gap-4 text-sm font-sans text-gray-200 hover:text-primary-gold transition-colors group"
                  >
                    <span>
                      <span className="text-xs font-mono text-primary-gold/75 mr-3">
                        {ch.num}
                      </span>
                      {ch.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-primary-gold/70 transition-transform duration-200 group-hover:translate-x-1"
                    >
                      &rarr;
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===================================================================
          2. MAIN EXHIBITION BODY: THE 3 STYLING CHAPTERS (OPEN TRIPTYCH RUNWAY)
          =================================================================== */}
      <main id="styling-chapters" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-20 sm:py-28 lg:py-32">
        <div className="space-y-24 sm:space-y-32 lg:space-y-36">
          {CHAPTER_SECTIONS.map((chapter) => (
            <section
              key={chapter.id}
              id={chapter.id}
              aria-label={chapter.ariaLabel}
              className="scroll-mt-24"
            >
              <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
                <p className="text-xs font-sans uppercase tracking-[0.26em] text-primary-gold mb-3">
                  Chapter {chapter.num}
                </p>
                <h2 className="font-serif font-normal text-3xl sm:text-5xl text-brand-white mb-4">
                  {chapter.title}
                </h2>
                <p className="text-sm sm:text-base text-gray-300 font-light mb-8">
                  {chapter.line}
                </p>
                <Link
                  to={chapter.enquireTo}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded border border-primary-gold/55 text-champagne-gold hover:bg-primary-gold hover:text-[#141210] text-xs font-sans font-medium uppercase tracking-[0.16em] transition-colors min-h-[44px] group"
                >
                  <span>{chapter.enquireLabel}</span>
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 items-end">
                {chapter.studies.map((study) => (
                  <button
                    key={study.id}
                    type="button"
                    onClick={() => openLightbox(study.id)}
                    aria-label={`Inspect ${study.title}`}
                    className="group block text-left w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold"
                  >
                    <div className="w-full overflow-hidden bg-[#181512] mb-4">
                      <img
                        src={study.image}
                        alt={study.alt}
                        loading="lazy"
                        className="w-full h-auto block transition-transform duration-700 group-hover:scale-103"
                      />
                    </div>
                    <h3 className="font-serif font-normal text-xl text-brand-white group-hover:text-primary-gold transition-colors">
                      {study.title}
                    </h3>
                    <p className="text-xs font-sans text-gray-400 mt-1">{study.venueType}</p>
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      {/* ===================================================================
          CHAPTER 4: THE CENTERED VENUE HORIZON (BESPOKE CONSULTATION)
          Symmetric closing axis with subtle candlelit lakeside veil
          =================================================================== */}
      <section
        id="chapter-bespoke-consultation"
        aria-label="Bespoke Styling Consultation"
        className="scroll-mt-24 relative w-full bg-[#141210] py-24 sm:py-32 lg:py-40 px-4 sm:px-6 overflow-hidden"
      >
        <img
          src={decoration8Img}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#141210] via-[#141210]/70 to-[#141210] pointer-events-none"
        />

        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <p className="text-xs font-sans uppercase tracking-[0.28em] text-champagne-gold mb-4">
            Bespoke Commissions
          </p>
          <h2 className="font-serif font-normal text-4xl sm:text-6xl lg:text-7xl text-brand-white leading-[1.05] mb-6">
            Custom <span className="italic text-primary-gold">Styling</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-300 font-light leading-relaxed mb-10">
            Share your date, venue, and preferred palette&mdash;we will review availability and craft a tailored scenic proposal.
          </p>
          <Link
            to="/decorations/enquire"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs sm:text-sm font-sans font-semibold tracking-[0.16em] uppercase transition-colors duration-200 min-h-[44px] group"
          >
            <span>Request a Consultation</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              &rarr;
            </span>
          </Link>
        </div>
      </section>

      {/* ===================================================================
          3. FULL-SCREEN LIGHTBOX VIEWER
          =================================================================== */}
      {activeLightboxStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxStudy.title}
          className="fixed inset-0 z-[70] bg-black/95 flex flex-col justify-between select-none"
          onClick={closeLightbox}
        >
          {/* Top Bar */}
          <div
            className="w-full px-4 sm:px-8 py-4 flex items-center justify-between gap-4 bg-[#100e0c] z-20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono text-xs text-primary-gold shrink-0">
                {String(lightboxIndex + 1).padStart(2, '0')} / {String(portfolioStudies.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="w-4 h-[1px] bg-white/25 shrink-0" />
              <h2 className="font-serif text-base sm:text-xl text-brand-white truncate">
                {activeLightboxStudy.title}
              </h2>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setIsZoomed((z) => !z)}
                className="px-3.5 py-2 rounded bg-white/10 hover:bg-white/20 text-xs font-sans text-gray-200 cursor-pointer transition-colors min-h-[36px]"
              >
                {isZoomed ? 'Reset Zoom' : 'Zoom +'}
              </button>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close full-screen viewer"
                className="w-9 h-9 rounded bg-white/10 hover:bg-primary-gold text-brand-white hover:text-[#141210] flex items-center justify-center text-lg transition-colors cursor-pointer"
              >
                &times;
              </button>
            </div>
          </div>

          {/* Center Image Stage */}
          <div
            className="relative flex-1 w-full flex items-center justify-center overflow-auto px-4 sm:px-16 py-2"
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                showPrevImage()
              }}
              aria-label="Previous image"
              className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded bg-[#181512] hover:bg-primary-gold text-champagne-gold hover:text-[#141210] border border-primary-gold/50 flex items-center justify-center transition-colors cursor-pointer"
            >
              &#8592;
            </button>

            <img
              src={activeLightboxStudy.image}
              alt={activeLightboxStudy.alt}
              onClick={(e) => {
                e.stopPropagation()
                setIsZoomed((z) => !z)
              }}
              className={`transition-transform duration-300 ${
                isZoomed
                  ? 'max-w-none w-[135vw] sm:w-[115vw] max-h-none cursor-zoom-out'
                  : 'max-h-[72vh] sm:max-h-[76vh] max-w-[92vw] sm:max-w-[82vw] w-auto h-auto object-contain cursor-zoom-in'
              }`}
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                showNextImage()
              }}
              aria-label="Next image"
              className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded bg-[#181512] hover:bg-primary-gold text-champagne-gold hover:text-[#141210] border border-primary-gold/50 flex items-center justify-center transition-colors cursor-pointer"
            >
              &#8594;
            </button>
          </div>

          {/* Bottom Caption & Enquire Action */}
          <div
            className="w-full px-4 sm:px-8 py-4 bg-[#100e0c] border-t border-white/10 z-20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-gold block">
                  {activeLightboxStudy.categoryTag} &bull; {activeLightboxStudy.venueType}
                </span>
                <p className="font-sans text-xs sm:text-sm text-gray-300 mt-0.5">
                  {activeLightboxStudy.summary}
                </p>
              </div>
              <Link
                to={`/decorations/enquire?style=${encodeURIComponent(activeLightboxStudy.title)}&occasion=${encodeURIComponent(activeLightboxStudy.occasionParam)}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary-gold text-[#141210] hover:bg-gold-highlight font-sans text-xs font-semibold uppercase tracking-[0.16em] rounded transition-colors shrink-0"
              >
                <span>Enquire About This Style</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
