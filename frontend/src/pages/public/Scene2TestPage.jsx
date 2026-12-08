import { useState } from 'react'
import wd1Img from '../../assets/images/wd 1.jpg'
import chocoImg from '../../assets/images/3.jpg'

const INITIAL_DEMO_CART = [
  {
    id: 'demo-1',
    number: '01',
    title: 'The Champagne & Crimson Royal Wedding Cake',
    tierLabel: '3 Grand Tiers',
    flavor: 'Madagascar Bourbon Vanilla & Strawberry Compote',
    specialNote: 'Complimentary gold cake board styling',
    quantity: 1,
    priceUGX: 450000,
    image: wd1Img,
    imageAlt: 'The Champagne & Crimson Royal Wedding Cake on a gold stand',
  },
  {
    id: 'demo-2',
    number: '02',
    title: 'Truffle Ganache & Berry Cascade',
    tierLabel: '2 Decadent Tiers',
    flavor: 'Triple Belgian Dark Chocolate Ganache',
    specialNote: '',
    quantity: 1,
    priceUGX: 210000,
    image: chocoImg,
    imageAlt: 'Truffle Ganache & Berry Cascade two-tier dark chocolate drip cake',
  },
]

const SCENES = [
  {
    id: 'scene1',
    short: '01. Open Exhibition Ledger',
    title: 'Cart 01 / The Open Exhibition Ledger',
    subtitle: 'Borderless Split · Full Unclipped Preview Left · Interactive Ledger Right',
  },
  {
    id: 'scene2',
    short: '02. Split Atelier + Slip',
    title: 'Cart 02 / The Split Selection + Matte Order Slip',
    subtitle: 'Thumbnail List Left · Sticky #181512 Totals & Enquiry Slip Right',
  },
  {
    id: 'scene3',
    short: '03. Two-Act Inline Checkout',
    title: 'Cart 03 / Selection Ledger + Inline Order Form',
    subtitle: 'No Pop-Up Modal · Items Above & Inline Customer Details Below',
  },
  {
    id: 'scene4',
    short: '04. Matte Salon Plinths',
    title: 'Cart 04 / Twin Matte Creation Plinths',
    subtitle: 'Side-by-Side Unbordered #181512 Plinths · Quiet Bottom Summary',
  },
  {
    id: 'scene5',
    short: '05. Minimalist Studio Tray',
    title: 'Cart 05 / The Minimalist Editorial Tray',
    subtitle: 'Centered Single-Column Hairline List · Clean Right-Aligned Totals',
  },
  {
    id: 'scene6',
    short: '06. Showcase & Index',
    title: 'Cart 06 / The Chiaroscuro Preview + Index',
    subtitle: 'Interactive Index & Totals Left · Unclipped Cake Frame Right',
  },
]

function formatUGX(amount) {
  return `UGX ${amount.toLocaleString()}`
}

function SceneBanner({ scene }) {
  return (
    <div className="bg-[#181512] py-2.5 px-4 sm:px-6 border-y border-primary-gold/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1">
      <span className="text-xs font-serif text-primary-gold tracking-widest uppercase">
        {scene.title}
      </span>
      <span className="text-[10px] text-gray-400 uppercase tracking-wider font-mono">
        {scene.subtitle}
      </span>
    </div>
  )
}

function QuantityControls({ quantity, onDecrease, onIncrease, onRemove, darkInset = false }) {
  const btnBg = darkInset ? 'bg-[#141210]' : 'bg-[#181512]'
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className={`inline-flex items-center border border-white/15 rounded ${btnBg}`}>
        <button
          type="button"
          onClick={onDecrease}
          aria-label="Decrease quantity"
          className="px-3 py-2 text-xs font-mono text-gray-300 hover:text-primary-gold cursor-pointer min-h-[38px]"
        >
          &minus;
        </button>
        <span className="px-3 text-xs font-mono text-brand-white min-w-[2rem] text-center">
          {quantity}
        </span>
        <button
          type="button"
          onClick={onIncrease}
          aria-label="Increase quantity"
          className="px-3 py-2 text-xs font-mono text-gray-300 hover:text-primary-gold cursor-pointer min-h-[38px]"
        >
          +
        </button>
      </div>
      <button
        type="button"
        onClick={onRemove}
        className="text-xs font-sans text-gray-400 hover:text-primary-gold underline underline-offset-4 cursor-pointer min-h-[38px]"
      >
        Remove
      </button>
    </div>
  )
}

export default function Scene2TestPage() {
  const [activeTab, setActiveTab] = useState('all')
  const [demoItems, setDemoItems] = useState(INITIAL_DEMO_CART)
  const [selectedId, setSelectedId] = useState('demo-1')

  const isVisible = (id) => activeTab === 'all' || activeTab === id
  const activeItem = demoItems.find((it) => it.id === selectedId) || demoItems[0]
  const totalCount = demoItems.reduce((sum, it) => sum + it.quantity, 0)
  const totalUGX = demoItems.reduce((sum, it) => sum + it.priceUGX * it.quantity, 0)

  const changeQty = (id, delta) => {
    setDemoItems((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, quantity: Math.max(1, it.quantity + delta) } : it
      )
    )
  }

  const removeDemo = (id) => {
    setDemoItems((prev) => {
      const next = prev.filter((it) => it.id !== id)
      return next.length > 0 ? next : INITIAL_DEMO_CART
    })
  }

  return (
    <div className="w-full min-h-screen bg-dark-canvas text-brand-white font-sans">
      {/* Sticky Scene Selector Bar */}
      <div className="sticky top-20 z-40 bg-[#141210] border-b border-primary-gold/25 py-3 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 bg-primary-gold shrink-0" />
            <h1 className="text-xs sm:text-sm font-serif uppercase tracking-[0.18em] text-primary-gold font-normal">
              Cart Page Lab &bull; 6 Scenes
            </h1>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded text-[11px] font-mono tracking-wider uppercase transition-colors cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-primary-gold text-[#141210] font-semibold'
                  : 'border border-white/15 text-gray-300 hover:border-primary-gold/60 hover:text-white'
              }`}
            >
              All 6
            </button>
            {SCENES.map((scene) => (
              <button
                key={scene.id}
                type="button"
                onClick={() => setActiveTab(scene.id)}
                className={`px-3 py-1.5 rounded text-[11px] font-mono tracking-wider uppercase transition-colors cursor-pointer ${
                  activeTab === scene.id
                    ? 'bg-primary-gold text-[#141210] font-semibold'
                    : 'border border-white/15 text-gray-300 hover:border-primary-gold/60 hover:text-white'
                }`}
              >
                {scene.short}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SCENE 01 — THE OPEN EXHIBITION LEDGER                                     */}
      {/* ========================================================================= */}
      {isVisible('scene1') && (
        <div className="border-b border-primary-gold/20">
          {activeTab === 'all' && <SceneBanner scene={SCENES[0]} />}
          <section className="w-full bg-[#141210] py-16 sm:py-24 px-4 sm:px-6 lg:px-12">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-44 bg-[#181512] overflow-hidden">
                <img
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  className="w-full h-auto block"
                />
                <div className="p-5 border-t border-white/10">
                  <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-primary-gold">
                    Previewing {activeItem.number}
                  </p>
                  <p className="font-serif font-normal text-lg text-brand-white mt-1">
                    {activeItem.title}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-sans uppercase tracking-[0.26em] text-champagne-gold mb-3">
                    Atelier Basket &bull; {totalCount} {totalCount === 1 ? 'Creation' : 'Creations'}
                  </p>
                  <h2 className="font-serif font-normal text-3xl sm:text-5xl text-brand-white leading-[1.08] mb-10">
                    Your Celebration <span className="italic text-primary-gold">Selection</span>
                  </h2>

                  <div className="divide-y divide-white/10 border-y border-white/10">
                    {demoItems.map((item) => {
                      const isCurrent = activeItem.id === item.id
                      return (
                        <div key={item.id} className="py-6 space-y-4">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                            <button
                              type="button"
                              onClick={() => setSelectedId(item.id)}
                              className="text-left cursor-pointer group flex items-baseline gap-4"
                            >
                              <span
                                className={`font-mono text-xs tracking-[0.22em] ${
                                  isCurrent ? 'text-primary-gold' : 'text-gray-500'
                                }`}
                              >
                                {item.number}
                              </span>
                              <div>
                                <h3
                                  className={`font-serif font-normal text-xl transition-colors ${
                                    isCurrent ? 'text-primary-gold' : 'text-brand-white group-hover:text-champagne-gold'
                                  }`}
                                >
                                  {item.title}
                                </h3>
                                <p className="text-xs text-gray-400 mt-1">
                                  {item.tierLabel} &middot; {item.flavor}
                                </p>
                              </div>
                            </button>
                            <span className="font-serif text-xl text-champagne-gold shrink-0">
                              {formatUGX(item.priceUGX * item.quantity)}
                            </span>
                          </div>

                          <div className="pl-8">
                            <QuantityControls
                              quantity={item.quantity}
                              onDecrease={() => changeQty(item.id, -1)}
                              onIncrease={() => changeQty(item.id, 1)}
                              onRemove={() => removeDemo(item.id)}
                            />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-400">
                      Estimated Total
                    </p>
                    <p className="font-serif font-normal text-3xl text-primary-gold mt-1">
                      {formatUGX(totalUGX)}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="px-8 py-4 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs font-semibold uppercase tracking-[0.16em] min-h-[44px] cursor-pointer"
                  >
                    Request Order Review &rarr;
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SCENE 02 — THE SPLIT SELECTION + MATTE ORDER SLIP                         */}
      {/* ========================================================================= */}
      {isVisible('scene2') && (
        <div className="border-b border-primary-gold/20">
          {activeTab === 'all' && <SceneBanner scene={SCENES[1]} />}
          <section className="w-full bg-[#141210] py-16 sm:py-24 px-4 sm:px-6 lg:px-12">
            <div className="max-w-7xl mx-auto">
              <div className="mb-12">
                <p className="text-xs font-sans uppercase tracking-[0.26em] text-primary-gold mb-3">
                  Your Selection
                </p>
                <h2 className="font-serif font-normal text-3xl sm:text-5xl text-brand-white">
                  Celebration <span className="italic text-primary-gold">Basket</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-7 space-y-5">
                  {demoItems.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#181512] p-5 sm:p-6 flex flex-col sm:flex-row gap-6 items-start"
                    >
                      <div className="w-full sm:w-32 shrink-0 overflow-hidden bg-[#141210]">
                        <img src={item.image} alt={item.imageAlt} className="w-full h-auto block" />
                      </div>
                      <div className="flex-1 space-y-3 w-full">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="font-mono text-[11px] text-primary-gold tracking-[0.2em]">
                              {item.number} &middot; {item.tierLabel}
                            </p>
                            <h3 className="font-serif font-normal text-xl text-brand-white mt-1">
                              {item.title}
                            </h3>
                            <p className="text-xs text-gray-400 mt-1">{item.flavor}</p>
                          </div>
                          <span className="font-serif text-lg text-champagne-gold shrink-0">
                            {formatUGX(item.priceUGX * item.quantity)}
                          </span>
                        </div>
                        <QuantityControls
                          quantity={item.quantity}
                          onDecrease={() => changeQty(item.id, -1)}
                          onIncrease={() => changeQty(item.id, 1)}
                          onRemove={() => removeDemo(item.id)}
                          darkInset
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <aside className="lg:col-span-5 lg:sticky lg:top-44 bg-[#181512] p-8 sm:p-10 space-y-6">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-champagne-gold mb-4">
                      Order Slip Summary
                    </p>
                    <dl className="space-y-3 text-sm border-b border-white/10 pb-5">
                      <div className="flex justify-between">
                        <dt className="text-gray-400 font-light">Selected Creations</dt>
                        <dd className="text-brand-white">{totalCount}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-gray-400 font-light">Estimated Total</dt>
                        <dd className="font-serif text-xl text-primary-gold">{formatUGX(totalUGX)}</dd>
                      </div>
                    </dl>
                  </div>
                  <p className="text-xs text-gray-400 font-light leading-relaxed">
                    Final availability, inscription notes, and Kampala venue delivery timing are confirmed upon atelier review.
                  </p>
                  <button
                    type="button"
                    className="w-full py-4 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs font-semibold uppercase tracking-[0.16em] min-h-[44px] cursor-pointer"
                  >
                    Proceed to Order Details &rarr;
                  </button>
                </aside>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SCENE 03 — SELECTION LEDGER + INLINE ORDER FORM                           */}
      {/* ========================================================================= */}
      {isVisible('scene3') && (
        <div className="border-b border-primary-gold/20">
          {activeTab === 'all' && <SceneBanner scene={SCENES[2]} />}
          <section className="w-full bg-[#141210] py-16 sm:py-24 px-4 sm:px-6 lg:px-12">
            <div className="max-w-5xl mx-auto space-y-16">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/10">
                  <div>
                    <p className="text-xs font-sans uppercase tracking-[0.26em] text-primary-gold mb-2">
                      Step 01 &mdash; Selected Cakes
                    </p>
                    <h2 className="font-serif font-normal text-3xl sm:text-4xl text-brand-white">
                      Your Order <span className="italic text-primary-gold">Brief</span>
                    </h2>
                  </div>
                  <p className="font-serif text-2xl text-primary-gold">{formatUGX(totalUGX)}</p>
                </div>

                <div className="divide-y divide-white/10">
                  {demoItems.map((item) => (
                    <div key={item.id} className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                      <div className="flex items-center gap-5">
                        <img src={item.image} alt={item.imageAlt} className="w-16 h-16 object-cover rounded shrink-0" />
                        <div>
                          <h3 className="font-serif font-normal text-lg text-brand-white">{item.title}</h3>
                          <p className="text-xs text-gray-400 mt-0.5">{item.tierLabel} &middot; {item.flavor}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between sm:justify-end gap-6">
                        <QuantityControls
                          quantity={item.quantity}
                          onDecrease={() => changeQty(item.id, -1)}
                          onIncrease={() => changeQty(item.id, 1)}
                          onRemove={() => removeDemo(item.id)}
                        />
                        <span className="font-serif text-lg text-champagne-gold shrink-0">
                          {formatUGX(item.priceUGX * item.quantity)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#181512] p-8 sm:p-10 space-y-6">
                <p className="text-xs font-sans uppercase tracking-[0.24em] text-primary-gold">
                  Step 02 &mdash; Client &amp; Venue Details (No Pop-Up Modal)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="Full Name *"
                    className="bg-[#141210] border border-white/15 rounded px-4 py-3 text-sm text-brand-white min-h-[44px]"
                  />
                  <input
                    type="tel"
                    placeholder="Phone / WhatsApp *"
                    className="bg-[#141210] border border-white/15 rounded px-4 py-3 text-sm text-brand-white min-h-[44px]"
                  />
                  <input
                    type="date"
                    aria-label="Celebration Date"
                    className="bg-[#141210] border border-white/15 rounded px-4 py-3 text-sm text-brand-white min-h-[44px]"
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    className="px-8 py-4 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs font-semibold uppercase tracking-[0.16em] min-h-[44px] cursor-pointer"
                  >
                    Confirm &amp; Send to Atelier &rarr;
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SCENE 04 — TWIN MATTE CREATION PLINTHS                                    */}
      {/* ========================================================================= */}
      {isVisible('scene4') && (
        <div className="border-b border-primary-gold/20">
          {activeTab === 'all' && <SceneBanner scene={SCENES[3]} />}
          <section className="w-full bg-[#141210] py-16 sm:py-24 px-4 sm:px-6 lg:px-12">
            <div className="max-w-7xl mx-auto">
              <div className="text-center max-w-xl mx-auto mb-14">
                <p className="text-xs font-sans uppercase tracking-[0.26em] text-primary-gold mb-3">
                  Cart Salon
                </p>
                <h2 className="font-serif font-normal text-3xl sm:text-4xl text-brand-white">
                  Reserved <span className="italic text-primary-gold">Creations</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                {demoItems.map((item) => (
                  <div key={item.id} className="bg-[#181512] grid grid-cols-1 sm:grid-cols-12 items-stretch">
                    <div className="sm:col-span-5 overflow-hidden bg-[#141210]">
                      <img src={item.image} alt={item.imageAlt} className="w-full h-auto block" />
                    </div>
                    <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                      <div>
                        <p className="font-mono text-[11px] text-primary-gold tracking-[0.22em] mb-2">
                          {item.number} &middot; {item.tierLabel}
                        </p>
                        <h3 className="font-serif font-normal text-2xl text-brand-white mb-2">
                          {item.title}
                        </h3>
                        <p className="text-xs text-gray-400 leading-relaxed mb-4">{item.flavor}</p>
                        <p className="font-serif text-xl text-champagne-gold">
                          {formatUGX(item.priceUGX * item.quantity)}
                        </p>
                      </div>
                      <QuantityControls
                        quantity={item.quantity}
                        onDecrease={() => changeQty(item.id, -1)}
                        onIncrease={() => changeQty(item.id, 1)}
                        onRemove={() => removeDemo(item.id)}
                        darkInset
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-gray-400">
                    Estimated Total ({totalCount} items)
                  </span>
                  <p className="font-serif text-3xl text-primary-gold mt-1">{formatUGX(totalUGX)}</p>
                </div>
                <button
                  type="button"
                  className="px-9 py-4 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs font-semibold uppercase tracking-[0.16em] min-h-[44px] cursor-pointer"
                >
                  Request Order Review &rarr;
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SCENE 05 — THE MINIMALIST EDITORIAL TRAY                                  */}
      {/* ========================================================================= */}
      {isVisible('scene5') && (
        <div className="border-b border-primary-gold/20">
          {activeTab === 'all' && <SceneBanner scene={SCENES[4]} />}
          <section className="w-full bg-[#141210] py-16 sm:py-24 px-4 sm:px-6 lg:px-12">
            <div className="max-w-4xl mx-auto">
              <div className="mb-10">
                <p className="text-xs font-sans uppercase tracking-[0.26em] text-champagne-gold mb-2">
                  Atelier Tray
                </p>
                <h2 className="font-serif font-normal text-3xl sm:text-5xl text-brand-white">
                  Review Your <span className="italic text-primary-gold">Request</span>
                </h2>
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {demoItems.map((item) => (
                  <div key={item.id} className="py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div className="flex items-start gap-5">
                      <img src={item.image} alt={item.imageAlt} className="w-20 h-20 object-cover rounded shrink-0" />
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-gold mb-1">
                          {item.tierLabel}
                        </p>
                        <h3 className="font-serif font-normal text-xl text-brand-white">{item.title}</h3>
                        <p className="text-xs text-gray-400 mt-1">{item.flavor}</p>
                        <div className="mt-4">
                          <QuantityControls
                            quantity={item.quantity}
                            onDecrease={() => changeQty(item.id, -1)}
                            onIncrease={() => changeQty(item.id, 1)}
                            onRemove={() => removeDemo(item.id)}
                          />
                        </div>
                      </div>
                    </div>
                    <span className="font-serif text-2xl text-primary-gold shrink-0">
                      {formatUGX(item.priceUGX * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <a
                  href="/creations"
                  className="text-xs font-sans uppercase tracking-[0.16em] text-champagne-gold hover:text-gold-highlight underline underline-offset-4"
                >
                  &larr; Continue Exploring Cakes
                </a>
                <div className="sm:text-right space-y-4">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-gray-400 block">
                      Estimated Total
                    </span>
                    <span className="font-serif text-3xl text-primary-gold">{formatUGX(totalUGX)}</span>
                  </div>
                  <button
                    type="button"
                    className="w-full sm:w-auto px-8 py-4 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs font-semibold uppercase tracking-[0.16em] min-h-[44px] cursor-pointer"
                  >
                    Submit Request &rarr;
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SCENE 06 — THE CHIAROSCURO PREVIEW + INDEX                                */}
      {/* ========================================================================= */}
      {isVisible('scene6') && (
        <div className="border-b border-primary-gold/20">
          {activeTab === 'all' && <SceneBanner scene={SCENES[5]} />}
          <section className="w-full bg-[#181512] py-16 sm:py-24 px-4 sm:px-6 lg:px-12">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-7 space-y-8">
                <div>
                  <p className="text-xs font-sans uppercase tracking-[0.26em] text-primary-gold mb-3">
                    Atelier Commission &bull; {totalCount} {totalCount === 1 ? 'Item' : 'Items'}
                  </p>
                  <h2 className="font-serif font-normal text-3xl sm:text-5xl text-brand-white">
                    Crafted For Your <span className="italic text-primary-gold">Table</span>
                  </h2>
                </div>

                <div className="space-y-4">
                  {demoItems.map((item) => {
                    const isCurrent = activeItem.id === item.id
                    return (
                      <div
                        key={item.id}
                        className={`p-5 transition-colors ${
                          isCurrent ? 'bg-[#141210] border-l-2 border-primary-gold' : 'bg-[#141210]/55'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <button
                            type="button"
                            onClick={() => setSelectedId(item.id)}
                            className="text-left cursor-pointer"
                          >
                            <p className="font-mono text-[11px] text-primary-gold tracking-[0.2em]">
                              {item.number} &middot; {item.tierLabel}
                            </p>
                            <h3 className="font-serif font-normal text-xl text-brand-white mt-0.5">
                              {item.title}
                            </h3>
                          </button>
                          <span className="font-serif text-xl text-champagne-gold shrink-0">
                            {formatUGX(item.priceUGX * item.quantity)}
                          </span>
                        </div>
                        <div className="mt-4">
                          <QuantityControls
                            quantity={item.quantity}
                            onDecrease={() => changeQty(item.id, -1)}
                            onIncrease={() => changeQty(item.id, 1)}
                            onRemove={() => removeDemo(item.id)}
                            darkInset
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-400">
                      Estimated Total
                    </p>
                    <p className="font-serif text-3xl text-primary-gold">{formatUGX(totalUGX)}</p>
                  </div>
                  <button
                    type="button"
                    className="px-8 py-4 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs font-semibold uppercase tracking-[0.16em] min-h-[44px] cursor-pointer"
                  >
                    Request Order Review &rarr;
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 overflow-hidden bg-[#141210]">
                <img
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
