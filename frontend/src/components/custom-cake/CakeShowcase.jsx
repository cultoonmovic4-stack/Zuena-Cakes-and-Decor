/**
 * Presentational sections for the Custom Cake Request page.
 * Corporate / editorial styling: flat surfaces, hairline borders, square corners.
 * Purely visual — no form logic lives here.
 */
import weddingImg from '../../assets/images/4.jpg'
import graduationImg from '../../assets/images/gd 4.jpg'
import professionImg from '../../assets/images/5.jpg'
import birthdayImg from '../../assets/images/2.jpg'
import colourfulImg from '../../assets/images/9.jpg'
import processImg from '../../assets/images/10.jpg'

export function HeroShowcase() {
  return (
    <section
      aria-labelledby="custom-cake-hero-heading"
      className="w-full bg-[#141210] py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-12"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <p className="text-xs font-sans uppercase tracking-[0.26em] text-champagne-gold mb-4">
            Bespoke Patisserie
          </p>
          <h1
            id="custom-cake-hero-heading"
            className="font-serif font-normal text-4xl sm:text-5xl lg:text-6xl text-brand-white leading-[1.08] mb-4"
          >
            Request a <span className="italic text-primary-gold">Custom Cake</span>
          </h1>
          <p className="text-base text-gray-300 font-light">
            Share your vision and let our bakers craft a one-of-a-kind centerpiece for your celebration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[#181512]">
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
            <div className="space-y-6">
              <p className="text-xs font-sans uppercase tracking-[0.24em] text-primary-gold">
                How Commissioning Works
              </p>
              <div className="space-y-4 text-sm text-gray-300 font-light">
                <p>
                  <span className="font-mono text-primary-gold mr-3">01</span>
                  Share event size, flavours &amp; colour palette
                </p>
                <p>
                  <span className="font-mono text-primary-gold mr-3">02</span>
                  Attach reference inspiration photos if you have any
                </p>
                <p>
                  <span className="font-mono text-primary-gold mr-3">03</span>
                  Our team confirms availability &amp; tailored quotation
                </p>
              </div>
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-4">
              <a
                href="#request-form"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs sm:text-sm font-sans font-semibold tracking-[0.16em] uppercase transition-colors duration-200 min-h-[44px] group"
              >
                <span>Start Your Request</span>
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-y-0.5">
                  &darr;
                </span>
              </a>
              <a
                href="#consultation-process"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded border border-primary-gold/55 text-champagne-gold hover:bg-primary-gold/10 hover:border-primary-gold text-xs sm:text-sm font-sans font-medium tracking-[0.14em] uppercase transition-colors duration-200 min-h-[44px]"
              >
                How It Works
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 overflow-hidden bg-[#141210]">
            <img
              src={weddingImg}
              alt="Four-tier custom white floral wedding cake"
              className="w-full h-auto block"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export function ProcessOrbit({ steps, notice }) {
  return (
    <section
      id="consultation-process"
      aria-labelledby="consultation-process-heading"
      className="w-full bg-[#141210] grid grid-cols-1 lg:grid-cols-12 overflow-hidden scroll-mt-20"
    >
      <div className="lg:col-span-5 flex items-center px-4 sm:px-8 lg:pl-12 lg:pr-0 pt-16 sm:pt-20 lg:py-20">
        <img
          src={processImg}
          alt="Two-tier cake with lit pink candles, strawberries and sugar flowers on a marble counter"
          loading="lazy"
          className="w-full h-auto block"
        />
      </div>

      <div className="lg:col-span-7 px-4 sm:px-8 lg:px-16 py-20 sm:py-28 lg:py-32">
        <p className="text-xs font-sans uppercase tracking-[0.26em] text-primary-gold mb-3">
          The Process
        </p>
        <h2
          id="consultation-process-heading"
          className="font-serif font-normal text-3xl sm:text-5xl text-brand-white mb-12"
        >
          From Idea to <span className="italic text-primary-gold">Celebration</span>
        </h2>

        <ol className="list-none p-0 m-0 space-y-10 max-w-xl mb-12">
          {steps.map((step) => (
            <li key={step.number} className="grid grid-cols-[3rem_1fr] gap-4 items-baseline">
              <span aria-hidden="true" className="font-mono text-sm text-primary-gold">
                {step.number}
              </span>
              <div>
                <h3 className="font-serif font-normal text-2xl text-brand-white mb-2">
                  <span className="sr-only">Step {Number(step.number)}: </span>
                  {step.title}
                </h3>
                <p className="m-0 text-sm sm:text-base text-gray-300 font-light leading-relaxed">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <p
          role="note"
          aria-label="Booking and payment notice"
          className="m-0 text-xs text-gray-400 font-light max-w-xl leading-relaxed"
        >
          {notice}
        </p>
      </div>
    </section>
  )
}

const GALLERY = [
  {
    num: '01',
    src: graduationImg,
    label: 'Graduation',
    note: 'Honours, crests & scholarly milestones sculpted to order.',
    alt: 'Navy and teal ombre graduation cake with a mortarboard topper',
  },
  {
    num: '02',
    src: professionImg,
    label: 'Profession-Themed',
    note: 'Bespoke tributes tailored to vocations, emblems & careers.',
    alt: 'Three-tier cream cake decorated with a heartbeat line, nurse cap and stethoscope',
  },
  {
    num: '03',
    src: birthdayImg,
    label: 'Birthday',
    note: 'Sculpted tiers & soft buttercream florals for joyful celebrations.',
    alt: 'Pink two-tier heart-shaped cake with buttercream roses and butterflies',
  },
  {
    num: '04',
    src: colourfulImg,
    label: 'Colourful Celebration',
    note: 'Vibrant expressive palettes & playful artisanal accents.',
    alt: 'Yellow two-tier cake with rainbow sprinkles and piped rosettes',
  },
]

export function InspirationGallery() {
  return (
    <section
      aria-labelledby="inspiration-gallery-heading"
      className="w-full bg-[#141210] py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-12"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14 sm:mb-20">
          <div>
            <p className="text-xs font-sans uppercase tracking-[0.26em] text-primary-gold mb-3">
              Directions
            </p>
            <h2
              id="inspiration-gallery-heading"
              className="m-0 font-serif font-normal text-3xl sm:text-5xl text-brand-white"
            >
              Styles We <span className="italic text-primary-gold">Can Create</span>
            </h2>
          </div>
          <p className="m-0 text-sm text-gray-400 font-light max-w-sm">
            A few directions for inspiration. Every cake is shaped around your brief.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-16 sm:gap-y-20 items-end">
          {GALLERY.map((item) => (
            <a key={item.num} href="#request-form" className="group block">
              <div className="w-full overflow-hidden mb-5">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-auto block transition-transform duration-700 group-hover:scale-103"
                />
              </div>
              <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-primary-gold/80 mb-1.5">
                {item.num}
              </p>
              <h3 className="font-serif font-normal text-2xl text-brand-white group-hover:text-primary-gold transition-colors mb-1.5">
                {item.label}
              </h3>
              <p className="m-0 text-sm text-gray-400 font-light">{item.note}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

const SIDEBAR_STEPS = ['Event Details', 'Cake Preferences', 'Design Inspiration', 'Contact & Delivery']

/** Flat progress list and running summary shown beside the form on large screens. */
export function RequestSidebar({
  currentStep,
  highestCompletedStep,
  values,
  onStepClick,
  isSubmitting = false,
}) {
  const rows = [
    ['Occasion', values.occasion],
    ['Date', values.eventDate],
    ['Servings', values.servings],
    ['Flavour', values.flavour],
    ['Style', values.cakeStyle],
    ['Tiers', values.tiers],
  ]

  return (
    <aside
      aria-label="Request summary"
      className="bg-[#181512] p-8 sm:p-10 space-y-8"
    >
      <div>
        <p className="m-0 mb-4 text-[11px] font-sans uppercase tracking-[0.22em] text-champagne-gold font-medium">
          Steps
        </p>
        <ol className="list-none p-0 m-0 space-y-2">
          {SIDEBAR_STEPS.map((label, i) => {
            const n = i + 1
            const done = n <= highestCompletedStep && n !== currentStep
            const active = n === currentStep
            const isClickable = !isSubmitting && (n < currentStep || n <= highestCompletedStep + 1)

            return (
              <li key={label}>
                <button
                  type="button"
                  disabled={!isClickable || !onStepClick}
                  onClick={() => onStepClick?.(n)}
                  aria-current={active ? 'step' : undefined}
                  className={`w-full py-2.5 px-3.5 rounded text-left text-sm flex items-center justify-between transition-colors ${
                    active
                      ? 'bg-primary-gold/10 text-primary-gold font-medium'
                      : isClickable && onStepClick
                      ? 'text-gray-300 hover:text-brand-white hover:bg-white/5 cursor-pointer'
                      : 'text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <span>
                    <span className="font-mono text-xs mr-2.5">0{n}</span>
                    {label}
                  </span>
                  {done && !active && (
                    <span aria-hidden="true" className="text-xs font-mono text-primary-gold">
                      &#10003;
                    </span>
                  )}
                  {active && <span aria-hidden="true">&rarr;</span>}
                </button>
              </li>
            )
          })}
        </ol>
      </div>

      <div className="pt-6 border-t border-white/10">
        <p className="m-0 mb-3 text-[11px] font-sans uppercase tracking-[0.22em] text-champagne-gold font-medium">
          Selections So Far
        </p>
        <dl className="m-0 space-y-2.5 text-xs">
          {rows.map(([label, value]) => (
            <div key={label} className="flex items-baseline justify-between gap-3">
              <dt className="text-gray-400">{label}</dt>
              <dd
                className={`m-0 text-right truncate max-w-[60%] ${
                  value ? 'text-brand-white' : 'text-gray-500'
                }`}
              >
                {value || '—'}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="m-0 pt-2 text-[11px] leading-relaxed text-gray-400 font-light">
        This is a summary only. Your request is reviewed by our bakers before anything is confirmed.
      </p>
    </aside>
  )
}
