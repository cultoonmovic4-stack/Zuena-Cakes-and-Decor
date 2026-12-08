import { useState, useRef, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router'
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
import { getLocalDateString, loadJQueryValidator } from '../../utils/jqueryValidation'

const occasionOptions = [
  'Wedding Reception',
  'Kwanjula / Introduction',
  'Milestone Celebration',
  'Full-Venue Styling',
  'Corporate Gala',
]

const disciplineOptions = [
  'Full-Venue Styling (Complete Room Transformation)',
  'Bridal Stage Backdrop & Dais Architecture',
  'Ceiling Voile Drapery & Lighting Canopy',
  'Guest Table Centerpieces & Linen Styling',
  'Floral Arch & Entrance Monolith Framing',
  'Dedicated On-Stage Cake Pedestal Styling',
  'Coordinated Celebration Cake & Stage Pairing',
  'Custom Combination (To discuss during consultation)',
]

const portfolioThumbnails = {
  'Forest Velvet & Fluted Arch Stage': decoration5Img,
  'Lakeside Double-Arch Floral Altar': decoration8Img,
  'Sculptural Wave-Panel Bridal Dais': decoration2Img,
  'Woven Raffia & Terracotta Stage': decoration110Img,
  'Blush & Burgundy Arch Stage': decoration4Img,
  'Emerald Ombre & Gold Arch Stage': decoration6Img,
  'Storybook Pillar Welcome Walkway': decoration9Img,
  'Emerald Canopy & Woven Basket Pavilion': decoration1Img,
  'Marble & Gold Frame Garden Stage': decoration0Img,
  'Wisteria Cloud & Chandelier Hall': decoration7Img,
}

export default function DecorationEnquiryPage() {
  const [searchParams] = useSearchParams()
  const prefilledStyle = searchParams.get('style') || ''
  const prefilledOccasion = searchParams.get('occasion') || ''

  // Pre-select matching discipline if coming from lookbook
  const defaultDiscipline =
    (prefilledStyle.includes('Chandelier') && 'Ceiling Voile Drapery & Lighting Canopy') ||
    (prefilledStyle.includes('Cake') && 'Coordinated Celebration Cake & Stage Pairing') ||
    (prefilledStyle.includes('Pillar') && 'Floral Arch & Entrance Monolith Framing') ||
    (prefilledStyle.includes('Pavilion') && 'Bridal Stage Backdrop & Dais Architecture') ||
    disciplineOptions[1]

  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    email: '',
    occasion: occasionOptions.includes(prefilledOccasion)
      ? prefilledOccasion
      : 'Wedding Reception',
    eventDate: '',
    venueLocation: '',
    guestCount: '',
    stylingDiscipline: defaultDiscipline,
    preferredPalette: '',
    notes: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [validationSummary, setValidationSummary] = useState('')
  const formRef = useRef(null)
  const validatorRef = useRef(null)
  const todayStr = getLocalDateString()

  useEffect(() => {
    if (submitted) return undefined

    let isMounted = true

    loadJQueryValidator().then(($) => {
      if (!isMounted || !formRef.current) return

      const validator = $(formRef.current).validate({
        ignore: '',
        errorElement: 'p',
        errorClass: 'jq-error text-xs font-sans text-red-300 mt-1.5',
        validClass: 'jq-valid',
        rules: {
          eventDate: {
            required: true,
            notPastDate: true,
          },
          venueLocation: {
            maxlength: 140,
          },
          guestCount: {
            maxlength: 60,
          },
          stylingDiscipline: {
            required: true,
          },
          preferredPalette: {
            maxlength: 160,
          },
          notes: {
            maxlength: 1000,
          },
          customerName: {
            required: true,
            minlength: 2,
            maxlength: 100,
            normalizer: (value) => value.trim(),
          },
          phone: {
            required: true,
            ugPhone: true,
            normalizer: (value) => value.trim(),
          },
          email: {
            email: true,
            normalizer: (value) => value.trim(),
          },
        },
        messages: {
          eventDate: {
            required: 'Please select your target celebration date.',
          },
          stylingDiscipline: {
            required: 'Please select a styling discipline.',
          },
          customerName: {
            required: 'Please enter your full name.',
            minlength: 'Name should be at least 2 characters.',
          },
          phone: {
            required: 'Please enter a telephone or WhatsApp number.',
          },
          email: {
            email: 'Please enter a valid email address.',
          },
        },
        highlight(element) {
          $(element)
            .addClass('border-red-400/70')
            .removeClass('border-white/15 focus:border-primary-gold')
        },
        unhighlight(element) {
          $(element)
            .removeClass('border-red-400/70')
            .addClass('border-white/15 focus:border-primary-gold')
        },
        errorPlacement(error, element) {
          error.insertAfter(element)
        },
        invalidHandler(_event, currentValidator) {
          const count = currentValidator.numberOfInvalids()
          setValidationSummary(
            count === 1
              ? 'Please complete the highlighted field below before continuing.'
              : `Please review the ${count} highlighted fields below before continuing.`
          )
        },
        submitHandler(_form, event) {
          event?.preventDefault()
          setValidationSummary('')
          setSubmitted(true)
          document.getElementById('enquiry-form')?.scrollIntoView({ behavior: 'smooth' })
        },
      })

      validatorRef.current = validator
    })

    return () => {
      isMounted = false
      if (validatorRef.current) {
        validatorRef.current.destroy()
        validatorRef.current = null
      }
    }
  }, [submitted])

  const handleFieldChange = (field, event) => {
    const { value } = event.target
    setFormData((prev) => ({ ...prev, [field]: value }))
    setValidationSummary('')
    if (validatorRef.current && event.target.getAttribute('aria-invalid') === 'true') {
      validatorRef.current.element(event.target)
    }
  }

  return (
    <div className="w-full bg-dark-canvas text-brand-white font-sans min-h-screen">
      {/* ===================================================================
          SCENE 1 — THE MATTE SALON PRELUDE
          =================================================================== */}
      <section className="w-full bg-[#141210] py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <p className="text-xs font-sans uppercase tracking-[0.26em] text-champagne-gold mb-4">
              Styling Enquiry
            </p>
            <h1 className="font-serif font-normal text-4xl sm:text-5xl text-brand-white leading-[1.08] mb-4">
              Every Sacred Setting Begins{' '}
              <span className="italic text-primary-gold">With a Conversation.</span>
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[#181512]">
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
              <div className="space-y-5">
                <p className="text-xs font-sans uppercase tracking-[0.24em] text-primary-gold">
                  What Happens Next
                </p>
                <p className="text-sm text-gray-300 font-light">
                  <span className="font-mono text-primary-gold mr-3">01</span>
                  Calendar &amp; venue availability verification
                </p>
                <p className="text-sm text-gray-300 font-light">
                  <span className="font-mono text-primary-gold mr-3">02</span>
                  Drapery, florals &amp; palette alignment
                </p>
                <p className="text-sm text-gray-300 font-light">
                  <span className="font-mono text-primary-gold mr-3">03</span>
                  Tailored scenic scope &amp; transparent proposal
                </p>
              </div>

              <div className="pt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#enquiry-form"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('enquiry-form')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs sm:text-sm font-sans font-semibold tracking-[0.16em] uppercase transition-colors duration-200 min-h-[44px] group cursor-pointer"
                >
                  <span>Begin Enquiry</span>
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-y-0.5">
                    &darr;
                  </span>
                </a>
                <Link
                  to="/decorations"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded border border-primary-gold/55 text-champagne-gold hover:bg-primary-gold/10 hover:border-primary-gold text-xs sm:text-sm font-sans font-medium tracking-[0.14em] uppercase transition-colors duration-200 min-h-[44px]"
                >
                  <span aria-hidden="true">&larr;</span>
                  <span>Lookbook</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 overflow-hidden bg-[#141210]">
              <img
                src={decoration1Img}
                alt="Emerald and ivory garden pavilion with hanging basket planters"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SCENE 2 — THE CANDLELIT CONCIERGE SHEET (SCENE 06)
          =================================================================== */}
      <section
        id="enquiry-form"
        aria-label="Decoration Enquiry Form"
        className="scroll-mt-24 relative w-full bg-[#141210] py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-12 overflow-hidden"
      >
        <img
          src={decoration7Img}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#141210] via-[#141210]/85 to-[#141210] pointer-events-none"
        />

        <div className="relative z-10 max-w-4xl mx-auto bg-[#141210]/95 border border-white/10 p-8 sm:p-12 lg:p-14">
          {submitted ? (
            /* Brief Summary Sheet */
            <div>
              <p className="inline-block px-3 py-1.5 bg-primary-gold/10 text-[11px] font-mono uppercase tracking-[0.2em] text-champagne-gold mb-5 rounded">
                Brief Ready &bull; Direct Studio Review
              </p>
              <h2 className="font-serif font-normal text-3xl sm:text-4xl text-brand-white leading-tight mb-4">
                Thank You, <span className="italic text-primary-gold">{formData.customerName}</span>.
              </h2>
              <p className="font-sans text-sm text-gray-300 leading-relaxed mb-8 max-w-2xl font-light">
                Your styling brief for a <strong className="text-brand-white font-medium">{formData.occasion}</strong> on{' '}
                <strong className="text-champagne-gold font-medium">{formData.eventDate}</strong> is prepared below. Online
                dispatch is not yet connected &mdash; please share these details by telephone or WhatsApp on{' '}
                <a href="tel:+256705100010" className="text-primary-gold underline hover:text-gold-highlight">
                  +256 705 100 010
                </a>{' '}
                so our Kampala team can confirm calendar availability.
              </p>

              <dl className="border-y border-white/10 py-6 mb-8 grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
                <div>
                  <dt className="text-gray-400">Venue / Area</dt>
                  <dd className="text-brand-white font-medium mt-1">
                    {formData.venueLocation || 'To be discussed during consultation'}
                  </dd>
                </div>
                <div>
                  <dt className="text-gray-400">Estimated Guest Scale</dt>
                  <dd className="text-brand-white font-medium mt-1">
                    {formData.guestCount || 'To be confirmed'}
                  </dd>
                </div>
                <div>
                  <dt className="text-gray-400">Selected Discipline</dt>
                  <dd className="text-champagne-gold font-medium mt-1">
                    {formData.stylingDiscipline}
                  </dd>
                </div>
                <div>
                  <dt className="text-gray-400">Preferred Palette</dt>
                  <dd className="text-brand-white font-medium mt-1">
                    {formData.preferredPalette || 'To align with stylist'}
                  </dd>
                </div>
                <div>
                  <dt className="text-gray-400">Telephone / WhatsApp</dt>
                  <dd className="text-brand-white font-medium mt-1">{formData.phone}</dd>
                </div>
                {formData.email && (
                  <div>
                    <dt className="text-gray-400">Email</dt>
                    <dd className="text-brand-white font-medium mt-1">{formData.email}</dd>
                  </div>
                )}
                {formData.notes && (
                  <div className="sm:col-span-2">
                    <dt className="text-gray-400">Special Vision Notes</dt>
                    <dd className="text-gray-300 mt-1 italic">
                      &ldquo;{formData.notes}&rdquo;
                    </dd>
                  </div>
                )}
              </dl>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="tel:+256705100010"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs font-semibold uppercase tracking-[0.16em] transition-colors min-h-[44px]"
                >
                  Call +256 705 100 010
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3.5 rounded border border-primary-gold/55 text-champagne-gold hover:bg-primary-gold/10 hover:border-primary-gold text-xs font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer min-h-[44px]"
                >
                  Edit Enquiry Details
                </button>
                <Link
                  to="/decorations"
                  className="px-6 py-3.5 rounded border border-white/15 text-gray-300 hover:border-white/40 hover:text-white text-xs font-medium uppercase tracking-[0.14em] transition-colors inline-flex items-center min-h-[44px]"
                >
                  Return to Lookbook
                </Link>
              </div>
            </div>
          ) : (
            /* Candlelit Concierge Form */
            <form
              ref={formRef}
              id="decoration-enquiry-form"
              noValidate
              onSubmit={(e) => e.preventDefault()}
              className="space-y-10"
            >
              <div className="text-center mb-10">
                <p className="text-xs font-sans uppercase tracking-[0.26em] text-primary-gold mb-3">
                  Scenic Atelier Concierge
                </p>
                <h2 className="font-serif font-normal text-3xl sm:text-5xl text-brand-white">
                  Decoration <span className="italic text-primary-gold">Enquiry</span>
                </h2>
              </div>

              {/* Selected Inspiration Strip */}
              {prefilledStyle && (
                <div className="p-4 bg-[#181512] border border-primary-gold/30 rounded flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    {portfolioThumbnails[prefilledStyle] && (
                      <img
                        src={portfolioThumbnails[prefilledStyle]}
                        alt={prefilledStyle}
                        className="w-12 h-12 rounded object-cover shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <span className="block text-[10px] font-mono uppercase tracking-[0.18em] text-primary-gold">
                        Selected Lookbook Reference
                      </span>
                      <strong className="text-brand-white font-serif font-normal text-sm sm:text-base truncate block mt-0.5">
                        {prefilledStyle}
                      </strong>
                    </div>
                  </div>
                  <Link
                    to="/decorations#styling-chapters"
                    className="text-xs font-sans text-champagne-gold hover:text-gold-highlight underline shrink-0 whitespace-nowrap"
                  >
                    Change Style
                  </Link>
                </div>
              )}

              {validationSummary && (
                <div
                  role="alert"
                  className="p-4 bg-red-950/60 border border-red-400/50 rounded text-xs text-red-200"
                >
                  {validationSummary}
                </div>
              )}

              {/* Part 1: Celebration Particulars */}
              <div className="space-y-5">
                <p className="text-xs font-sans uppercase tracking-[0.22em] text-primary-gold">
                  01 &mdash; Celebration Particulars
                </p>

                <input type="hidden" name="occasion" value={formData.occasion} />
                <div className="flex flex-wrap gap-2">
                  {occasionOptions.map((opt) => {
                    const isSelected = formData.occasion === opt
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, occasion: opt }))}
                        className={`px-4 py-2.5 rounded border text-xs font-sans transition-colors cursor-pointer min-h-[44px] ${
                          isSelected
                            ? 'border-primary-gold bg-primary-gold/10 text-primary-gold font-medium'
                            : 'bg-[#181512] border-white/15 text-gray-300 hover:border-primary-gold/50 hover:text-white'
                        }`}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="eventDate"
                      className="block text-[11px] font-mono uppercase tracking-[0.16em] text-champagne-gold/90 mb-2"
                    >
                      Target Date <span className="text-primary-gold">*</span>
                    </label>
                    <input
                      id="eventDate"
                      name="eventDate"
                      type="date"
                      min={todayStr}
                      value={formData.eventDate}
                      onChange={(e) => handleFieldChange('eventDate', e)}
                      style={{ colorScheme: 'dark' }}
                      className="w-full bg-[#181512] border border-white/15 focus:border-primary-gold rounded px-4 py-3 text-sm text-brand-white min-h-[44px] focus:outline-none cursor-pointer transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="venueLocation"
                      className="block text-[11px] font-mono uppercase tracking-[0.16em] text-champagne-gold/90 mb-2"
                    >
                      Venue Name or Area
                    </label>
                    <input
                      id="venueLocation"
                      name="venueLocation"
                      type="text"
                      placeholder="e.g. Speke Resort / Marquee"
                      value={formData.venueLocation}
                      onChange={(e) => handleFieldChange('venueLocation', e)}
                      className="w-full bg-[#181512] border border-white/15 focus:border-primary-gold rounded px-4 py-3 text-sm text-brand-white placeholder-gray-500 min-h-[44px] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="guestCount"
                      className="block text-[11px] font-mono uppercase tracking-[0.16em] text-champagne-gold/90 mb-2"
                    >
                      Guest Scale
                    </label>
                    <input
                      id="guestCount"
                      name="guestCount"
                      type="text"
                      placeholder="e.g. 150 – 200 guests"
                      value={formData.guestCount}
                      onChange={(e) => handleFieldChange('guestCount', e)}
                      className="w-full bg-[#181512] border border-white/15 focus:border-primary-gold rounded px-4 py-3 text-sm text-brand-white placeholder-gray-500 min-h-[44px] focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Part 2: Styling Discipline & Palette */}
              <div className="pt-8 border-t border-white/10 space-y-5">
                <p className="text-xs font-sans uppercase tracking-[0.22em] text-primary-gold">
                  02 &mdash; Styling Discipline &amp; Palette
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="stylingDiscipline"
                      className="block text-[11px] font-mono uppercase tracking-[0.16em] text-champagne-gold/90 mb-2"
                    >
                      Disciplines of Interest <span className="text-primary-gold">*</span>
                    </label>
                    <select
                      id="stylingDiscipline"
                      name="stylingDiscipline"
                      value={formData.stylingDiscipline}
                      onChange={(e) => handleFieldChange('stylingDiscipline', e)}
                      className="w-full bg-[#181512] border border-white/15 focus:border-primary-gold rounded px-4 py-3 text-sm text-brand-white min-h-[44px] focus:outline-none cursor-pointer transition-colors"
                    >
                      {disciplineOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#141210]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="preferredPalette"
                      className="block text-[11px] font-mono uppercase tracking-[0.16em] text-champagne-gold/90 mb-2"
                    >
                      Preferred Colour Palette
                    </label>
                    <input
                      id="preferredPalette"
                      name="preferredPalette"
                      type="text"
                      placeholder="e.g. Emerald & Champagne Gold"
                      value={formData.preferredPalette}
                      onChange={(e) => handleFieldChange('preferredPalette', e)}
                      className="w-full bg-[#181512] border border-white/15 focus:border-primary-gold rounded px-4 py-3 text-sm text-brand-white placeholder-gray-500 min-h-[44px] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="notes"
                    className="block text-[11px] font-mono uppercase tracking-[0.16em] text-champagne-gold/90 mb-2"
                  >
                    Special Vision Notes
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={3}
                    placeholder="Stage architecture cues, ceremonial notes, or cake visual pairing ideas..."
                    value={formData.notes}
                    onChange={(e) => handleFieldChange('notes', e)}
                    className="w-full bg-[#181512] border border-white/15 focus:border-primary-gold rounded px-4 py-3 text-sm text-brand-white placeholder-gray-500 resize-y focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Part 3: Contact Details */}
              <div className="pt-8 border-t border-white/10 space-y-5">
                <p className="text-xs font-sans uppercase tracking-[0.22em] text-primary-gold">
                  03 &mdash; Contact Details
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="customerName"
                      className="block text-[11px] font-mono uppercase tracking-[0.16em] text-champagne-gold/90 mb-2"
                    >
                      Full Name <span className="text-primary-gold">*</span>
                    </label>
                    <input
                      id="customerName"
                      name="customerName"
                      type="text"
                      placeholder="Your name"
                      value={formData.customerName}
                      onChange={(e) => handleFieldChange('customerName', e)}
                      className="w-full bg-[#181512] border border-white/15 focus:border-primary-gold rounded px-4 py-3 text-sm text-brand-white placeholder-gray-500 min-h-[44px] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-[11px] font-mono uppercase tracking-[0.16em] text-champagne-gold/90 mb-2"
                    >
                      Phone / WhatsApp <span className="text-primary-gold">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+256 7..."
                      value={formData.phone}
                      onChange={(e) => handleFieldChange('phone', e)}
                      className="w-full bg-[#181512] border border-white/15 focus:border-primary-gold rounded px-4 py-3 text-sm text-brand-white placeholder-gray-500 min-h-[44px] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[11px] font-mono uppercase tracking-[0.16em] text-champagne-gold/90 mb-2"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e)}
                      className="w-full bg-[#181512] border border-white/15 focus:border-primary-gold rounded px-4 py-3 text-sm text-brand-white placeholder-gray-500 min-h-[44px] focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Action Row */}
              <div className="pt-8 border-t border-white/10 text-center space-y-4">
                <button
                  type="submit"
                  className="px-9 py-4 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] min-h-[44px] cursor-pointer transition-colors"
                >
                  Submit Consultation Request &rarr;
                </button>
                <p className="text-xs text-gray-400 font-light">
                  Obligation-free enquiry &middot; Calendar availability confirmed upon consultation.
                </p>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* ===================================================================
          SCENE 3 — THE CANDLELIT PAVILION HORIZON (SCENE 05)
          =================================================================== */}
      <section
        aria-label="Personal Styling Consultation"
        className="relative w-full border-t border-white/10 bg-[#141210] py-24 sm:py-32 px-4 sm:px-6 lg:px-12 overflow-hidden"
      >
        <img
          src={decoration8Img}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#141210] via-[#141210]/85 to-[#141210] pointer-events-none"
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="text-xs font-sans uppercase tracking-[0.28em] text-champagne-gold mb-4">
            Kampala Styling Concierge
          </p>
          <h2 className="font-serif font-normal text-3xl sm:text-5xl text-brand-white leading-tight mb-6">
            Calm Precision Before <span className="italic text-primary-gold">Every Walk-In.</span>
          </h2>
          <p className="text-sm text-gray-300 font-light max-w-2xl mx-auto mb-10">
            01 Calendar Check &middot; 02 Swatch &amp; Drape Alignment &middot; 03 Tailored Scenic Proposal
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+256705100010"
              className="inline-flex items-center justify-center px-8 py-4 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs font-semibold uppercase tracking-[0.16em] min-h-[44px] transition-colors"
            >
              Call +256 705 100 010
            </a>
            <Link
              to="/decorations"
              className="inline-flex items-center justify-center px-8 py-4 rounded border border-primary-gold/55 text-champagne-gold hover:bg-primary-gold/10 hover:border-primary-gold text-xs font-medium uppercase tracking-[0.16em] min-h-[44px] transition-colors"
            >
              View Lookbook
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
