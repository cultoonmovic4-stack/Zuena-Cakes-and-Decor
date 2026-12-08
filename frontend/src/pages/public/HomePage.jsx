import { Link } from 'react-router'
import HomeLoader from '../../components/home/HomeLoader'
import weddingCakeImg from '../../assets/images/wd 1.jpg'
import receptionCanopyImg from '../../assets/images/decor 4.jpg'
import crystalWeddingCakeImg from '../../assets/images/wd 2.jpg'
import chocolateRoseCakeImg from '../../assets/images/8.jpg'
import blackGoldCakeImg from '../../assets/images/gd 2.jpg'
import goldRibbonCakeImg from '../../assets/images/gd 3.jpg'
import candlelitHallImg from '../../assets/images/decor 6.jpg'
import goldTableSettingImg from '../../assets/images/decor 1.jpg'

export default function HomePage() {
  return (
    <div className="w-full font-sans bg-dark-canvas text-brand-white">
      {/* Signature Luxury Atelier Entrance Loader */}
      <HomeLoader />

      {/* Hero Scene — The Candlelit Auditorium (Refined Scene 02) */}
      <section
        aria-label="Hero — A Celebration, Thoughtfully Created"
        className="relative w-full min-h-[calc(100svh-5rem)] flex items-center bg-[#141210] overflow-hidden"
      >
        {/* Full-Viewport Ballroom & Celebration Centerpiece Stage */}
        <img
          src="/scene2_celebration_bg.jpg"
          alt="Artisanal white celebration cake on a gold pedestal within an opulent candlelit ballroom floral setting"
          className="absolute inset-0 w-full h-full object-cover object-[74%_28%] sm:object-[68%_center] md:object-center pointer-events-none select-none"
        />

        {/* Stage Chiaroscuro Scrims — Preserve Right Ballroom Light, Anchor Lower-Left Slate */}
        <div
          aria-hidden="true"
          className="md:hidden absolute inset-0 bg-[#141210]/62 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-y-0 left-0 md:w-[68%] lg:w-[60%] bg-gradient-to-r from-[#141210]/95 via-[#141210]/68 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-[#141210]/75 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#141210] via-[#141210]/55 to-transparent pointer-events-none"
        />

        {/* Balanced Left-Stage Editorial Composition */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col items-center text-center sm:items-start sm:text-left">
              {/* Atelier Eyebrow */}
              <div
                data-aos="fade-up"
                className="inline-flex items-center gap-2.5 mb-4"
              >
                <span aria-hidden="true" className="w-5 h-[1px] bg-primary-gold hidden sm:inline-block" />
                <span className="text-[11px] font-mono uppercase tracking-[0.26em] text-champagne-gold">
                  Zuena Atelier &bull; Kampala
                </span>
              </div>

              {/* Primary Hero Display Title */}
              <h1
                data-aos="fade-up"
                data-aos-delay="80"
                className="font-serif font-normal text-3xl sm:text-5xl lg:text-[3.75rem] leading-[1.08] tracking-tight"
              >
                <span className="block text-brand-white">More Than a Cake.</span>
                <span className="block text-primary-gold italic mt-1">
                  A Celebration,
                </span>
                <span className="block text-brand-white mt-1">
                  Thoughtfully Created.
                </span>
              </h1>

              {/* Supporting Statement */}
              <p
                data-aos="fade-up"
                data-aos-delay="140"
                className="font-sans text-sm sm:text-base text-gray-200 leading-relaxed max-w-lg mt-5 mb-7 font-normal"
              >
                From exquisite celebration cakes to artfully curated event settings, we unite craftsmanship and aesthetic refinement to give every occasion a distinctive sense of occasion.
              </p>

              {/* Hero Pathways */}
              <div
                data-aos="fade-up"
                data-aos-delay="200"
                className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center sm:justify-start gap-3 sm:gap-4 w-full sm:w-auto"
              >
                <Link
                  to="/creations"
                  className="inline-flex items-center justify-center px-6 sm:px-7 py-3 sm:py-3.5 rounded text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase bg-primary-gold text-[#141210] hover:bg-gold-highlight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#141210] min-h-[44px] text-center whitespace-nowrap"
                >
                  Explore Our Creations
                </Link>
                <Link
                  to="/decorations"
                  className="inline-flex items-center justify-center px-6 sm:px-7 py-3 sm:py-3.5 rounded text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase border border-primary-gold/60 bg-[#141210]/60 text-champagne-gold hover:border-primary-gold hover:text-white hover:bg-primary-gold/10 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#141210] min-h-[44px] text-center whitespace-nowrap"
                >
                  Discover Our Decorations
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 — The Ballroom Spotlight: A World of Possibilities (Scene 03) */}
      <section
        id="world-of-possibilities"
        aria-label="A World of Possibilities"
        className="relative w-full min-h-[780px] flex items-center bg-[#141210] text-brand-white py-16 sm:py-24 overflow-hidden"
      >
        {/* Atmospheric Full-Room Backdrop (Crisp low-opacity chiaroscuro, no blur) */}
        <img
          src={receptionCanopyImg}
          alt="Candlelit reception hall atmospheric backdrop"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25 pointer-events-none select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#141210] via-[#141210]/60 to-[#141210] pointer-events-none"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Wing: Editorial Voice Inside the Room */}
            <div
              data-aos="fade-up"
              className="lg:col-span-6 text-center lg:text-left flex flex-col items-center lg:items-start"
            >
              <span className="text-[11px] font-mono uppercase tracking-[0.26em] text-primary-gold mb-3">
                Inside the Celebration
              </span>
              <h2 className="font-serif font-normal text-3xl sm:text-5xl text-brand-white leading-[1.1] tracking-tight">
                A World of{' '}
                <span className="text-primary-gold italic block sm:inline">
                  Possibilities.
                </span>
              </h2>
              <div aria-hidden="true" className="w-12 h-[1px] bg-primary-gold/60 my-6" />
              <p className="font-sans text-sm sm:text-base text-gray-200 leading-relaxed max-w-md mb-8 font-normal">
                From expressive birthday creations and tiered wedding centerpieces to full-room reception styling, every celebration is composed with intention.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-8">
                <Link
                  to="/creations"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans font-semibold tracking-[0.16em] uppercase text-primary-gold hover:text-gold-highlight border-b border-primary-gold/40 hover:border-gold-highlight pb-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold min-h-[44px] group"
                >
                  <span>Our Creations</span>
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </Link>
                <Link
                  to="/decorations"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans font-semibold tracking-[0.16em] uppercase text-champagne-gold hover:text-gold-highlight border-b border-primary-gold/40 hover:border-gold-highlight pb-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold min-h-[44px] group"
                >
                  <span>Decorations</span>
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </Link>
              </div>
            </div>

            {/* Right Wing: Single Lit Foreground Centerpiece */}
            <div
              data-aos="fade-left"
              data-aos-delay="100"
              className="lg:col-span-6 flex justify-center lg:justify-end"
            >
              <Link
                to="/creations"
                aria-label="Explore Wedding and Celebration Cakes"
                className="w-full max-w-md lg:max-w-lg group border border-primary-gold/40 bg-[#141210] p-2 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold"
              >
                <div className="aspect-4/5 w-full overflow-hidden">
                  <img
                    src={weddingCakeImg}
                    alt="Three-tier white wedding cake centerpiece with champagne drapery swags and deep-red roses"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] block"
                  />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — The Chiaroscuro Atelier: Inside the Craft (Refined Scene 02) */}
      <section
        aria-label="Inside the Craft — The Artistry Is in the Details"
        className="relative w-full min-h-[700px] md:min-h-[780px] lg:min-h-[820px] flex flex-col justify-between bg-[#141210] text-brand-white overflow-hidden"
      >
        {/* Full-Bleed Artisan Craft Photography (Right Side Open & Unobstructed) */}
        <img
          src="/scene3_inside_the_craft.jpg"
          alt="Close-up of artisan patissier's hands delicately placing a handcrafted sugar flower onto a textured celebration cake using fine tweezers"
          className="absolute inset-0 w-full h-full object-cover object-[76%_24%] md:object-center pointer-events-none select-none"
        />

        {/* Chiaroscuro Lighting Scrims */}
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-[#141210] to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="md:hidden absolute inset-0 bg-[#141210]/62 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-y-0 left-0 md:w-[62%] lg:w-[58%] bg-gradient-to-r from-[#141210]/95 via-[#141210]/70 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-[#141210] via-[#141210]/85 to-transparent pointer-events-none"
        />

        {/* Balanced Content Container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 md:py-16 lg:py-20 flex-1 flex flex-col justify-between gap-10">
          {/* Center-Left Editorial Story (Vertically Centered on Desktop, Never Overlapping Cake) */}
          <div className="my-auto grid grid-cols-1 lg:grid-cols-12">
            <div data-aos="fade-up" className="lg:col-span-6">
              <span className="text-[11px] font-mono uppercase tracking-[0.26em] text-primary-gold block mb-3">
                Inside the Craft
              </span>
              <h2 className="font-serif font-normal text-3xl sm:text-5xl text-brand-white leading-[1.08] tracking-tight mb-3.5">
                The Artistry Is in the{' '}
                <span className="text-primary-gold italic">Details.</span>
              </h2>
              <p className="font-sans text-sm sm:text-base text-gray-200 leading-relaxed max-w-lg font-normal">
                Handcrafted in Kampala—from bespoke cakes to coordinated venue styling.
              </p>

              {/* Studio Pillars Contained Cleanly on the Left Side */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 py-4 my-6 border-y border-bronze/30 max-w-lg text-left">
                <div>
                  <span className="block font-serif text-xs sm:text-base text-champagne-gold font-semibold">
                    100% Bespoke
                  </span>
                  <span className="block font-sans text-[10px] sm:text-[11px] text-gray-400 mt-0.5">
                    Tailored tiers
                  </span>
                </div>
                <div className="border-x border-bronze/25 px-2 sm:px-3">
                  <span className="block font-serif text-xs sm:text-base text-champagne-gold font-semibold">
                    Cake + Decor
                  </span>
                  <span className="block font-sans text-[10px] sm:text-[11px] text-gray-400 mt-0.5">
                    Unified styling
                  </span>
                </div>
                <div className="pl-1 sm:pl-2">
                  <span className="block font-serif text-xs sm:text-base text-champagne-gold font-semibold">
                    Since 2014
                  </span>
                  <span className="block font-sans text-[10px] sm:text-[11px] text-gray-400 mt-0.5">
                    Kampala
                  </span>
                </div>
              </div>

              <Link
                to="/creations"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans font-semibold tracking-[0.16em] uppercase text-primary-gold hover:text-gold-highlight border-b border-primary-gold/40 hover:border-gold-highlight pb-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold min-h-[44px] group"
              >
                <span>Explore Our Creations</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </Link>
            </div>
          </div>

          {/* Grounded Bottom Detail Strip */}
          <div
            data-aos="fade-up"
            data-aos-delay="120"
            className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 pt-7 border-t border-primary-gold/25"
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary-gold block mb-1">
                Detail I
              </span>
              <h3 className="font-serif text-base text-brand-white font-medium mb-1">
                Sugar Florals
              </h3>
              <p className="font-sans text-xs text-gray-300 leading-relaxed">
                Petals shaped by hand with edible gold leaf.
              </p>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary-gold block mb-1">
                Detail II
              </span>
              <h3 className="font-serif text-base text-brand-white font-medium mb-1">
                Scratch Baking
              </h3>
              <p className="font-sans text-xs text-gray-300 leading-relaxed">
                Small-batch sponges &amp; buttercream baked fresh.
              </p>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary-gold block mb-1">
                Detail III
              </span>
              <h3 className="font-serif text-base text-brand-white font-medium mb-1">
                Venue Styling
              </h3>
              <p className="font-sans text-xs text-gray-300 leading-relaxed">
                White-glove delivery and reception table setup.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 — The Three-Act Promenade: Something Special Starts With an Idea (Scene 01) */}
      <section
        aria-label="Something Special Starts With an Idea"
        className="relative w-full bg-dark-canvas text-brand-white border-t border-bronze/25 py-16 sm:py-20 lg:py-24 overflow-hidden"
      >
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          {/* Centered Overture Headline */}
          <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-[11px] font-mono uppercase tracking-[0.26em] text-champagne-gold block mb-3">
              The Bespoke Journey
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-5xl text-primary-gold leading-[1.1] tracking-tight">
              <span>Something Special Starts</span>
              <span className="block mt-1 text-brand-white">With an Idea.</span>
            </h2>
          </div>

          {/* Three Full-Width Alternating Acts Separated by Hairlines */}
          <div className="divide-y divide-bronze/25 border-y border-bronze/25">
            {/* Step 01 */}
            <div className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div data-aos="fade-right" className="lg:col-span-5 lg:order-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-primary-gold block mb-2">
                  Step 01
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-brand-white font-normal mb-3">
                  Share Your Occasion &amp; Vision
                </h3>
                <p className="font-sans text-sm text-gray-300 leading-relaxed max-w-md">
                  Tell us what you&apos;re celebrating and the experience you have in mind. Every bespoke piece begins with your story.
                </p>
              </div>

              <div
                data-aos="fade-left"
                data-aos-delay="100"
                className="lg:col-span-7 lg:order-2 grid grid-cols-2 gap-3.5 sm:gap-5"
              >
                <div className="border border-bronze/30 bg-[#181512] p-1.5 sm:p-2">
                  <img
                    src={crystalWeddingCakeImg}
                    alt="Four-tier ivory wedding cake adorned with handcrafted white sugar magnolias and crystal accents"
                    className="w-full aspect-4/5 object-cover object-top block select-none"
                  />
                </div>
                <div className="border border-bronze/30 bg-[#181512] p-1.5 sm:p-2">
                  <img
                    src={chocolateRoseCakeImg}
                    alt="Three-tier dark chocolate wedding cake decorated with bronze and champagne sugar roses on a gold board"
                    className="w-full aspect-4/5 object-cover object-top block select-none"
                  />
                </div>
              </div>
            </div>

            {/* Step 02 */}
            <div className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div data-aos="fade-left" className="lg:col-span-5 lg:order-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-primary-gold block mb-2">
                  Step 02
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-brand-white font-normal mb-3">
                  Explore Custom Flavours &amp; Craft
                </h3>
                <p className="font-sans text-sm text-gray-300 leading-relaxed max-w-md">
                  Discover tier proportions, signature flavour pairings, handcrafted sugar florals, and gold-leaf finishes tailored to your guests.
                </p>
              </div>

              <div
                data-aos="fade-right"
                data-aos-delay="100"
                className="lg:col-span-7 lg:order-1 grid grid-cols-2 gap-3.5 sm:gap-5"
              >
                <div className="border border-bronze/30 bg-[#181512] p-1.5 sm:p-2">
                  <img
                    src={blackGoldCakeImg}
                    alt="Three-tier matte black and gold drip celebration cake with gold leaf on a brass pedestal"
                    className="w-full aspect-4/5 object-cover object-top block select-none"
                  />
                </div>
                <div className="border border-bronze/30 bg-[#181512] p-1.5 sm:p-2">
                  <img
                    src={goldRibbonCakeImg}
                    alt="Three-tier ivory and chocolate celebration cake finished with a satin gold ribbon bow"
                    className="w-full aspect-4/5 object-cover object-top block select-none"
                  />
                </div>
              </div>
            </div>

            {/* Step 03 */}
            <div className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div data-aos="fade-right" className="lg:col-span-5 lg:order-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-primary-gold block mb-2">
                  Step 03
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-brand-white font-normal mb-3">
                  Composed for the Whole Room
                </h3>
                <p className="font-sans text-sm text-gray-300 leading-relaxed max-w-md">
                  From the centerpiece cake to coordinated table settings and venue drapery, every detail is styled as one unified celebration.
                </p>
              </div>

              <div
                data-aos="fade-left"
                data-aos-delay="100"
                className="lg:col-span-7 lg:order-2 grid grid-cols-2 gap-3.5 sm:gap-5"
              >
                <div className="border border-bronze/30 bg-[#181512] p-1.5 sm:p-2">
                  <img
                    src={candlelitHallImg}
                    alt="Candlelit reception hall styled with ceiling drapery, warm fairy lights, and olive-draped banquet tables"
                    className="w-full aspect-4/3 object-cover object-center block select-none"
                  />
                </div>
                <div className="border border-bronze/30 bg-[#181512] p-1.5 sm:p-2">
                  <img
                    src={goldTableSettingImg}
                    alt="Reception banquet table set with gold-rimmed glass chargers, folded linen napkins, gold flatware, and floral arrangements"
                    className="w-full aspect-4/3 object-cover object-[center_65%] block select-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Centered Closing Invitation */}
          <div data-aos="fade-up" data-aos-delay="120" className="mt-12 text-center">
            <Link
              to="/custom-cake"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight transition-colors duration-200 font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#141210] min-h-[44px] text-center group"
            >
              <span>Let&apos;s Create Something Special</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
