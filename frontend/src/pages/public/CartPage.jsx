import { useState, useRef, useEffect, useCallback } from 'react'
import { Link } from 'react-router'
import { useCart } from '../../context/useCart.js'
import { createOrder } from '../../admin/orders/ordersService.js'
import { getLocalDateString, loadJQueryValidator } from '../../utils/jqueryValidation.js'

function formatUGX(amount) {
  return `UGX ${amount.toLocaleString()}`
}

export default function CartPage() {
  const {
    items,
    removeItem,
    updateQuantity,
    clearCart,
    totalCount,
    totalUGX,
    totalFormatted,
  } = useCart()

  // Order Review Modal & Submission State
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedOrder, setSubmittedOrder] = useState(null)
  const [formError, setFormError] = useState('')

  // Form Fields
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [customerEmail, setCustomerEmail] = useState('')
  const [occasion, setOccasion] = useState('Celebration')
  const [eventDate, setEventDate] = useState('')
  const [deliveryAddress, setDeliveryAddress] = useState('')
  const [orderNotes, setOrderNotes] = useState('')

  const formRef = useRef(null)
  const validatorRef = useRef(null)
  const submitCallbackRef = useRef(null)
  const todayStr = getLocalDateString()

  const closeModal = useCallback(() => {
    if (!isSubmitting) {
      setIsReviewModalOpen(false)
      setFormError('')
    }
  }, [isSubmitting])

  const submitOrderToAtelier = useCallback(async () => {
    const name = customerName.trim()
    const phone = customerPhone.trim()

    if (!name || !phone) {
      setFormError('Please provide your name and phone number so our atelier can contact you.')
      return
    }

    setIsSubmitting(true)
    setFormError('')

    try {
      const created = await createOrder({
        items,
        totalUGX,
        customer: {
          name,
          phone,
          email: customerEmail.trim() || 'customer@zuena.co.ug',
        },
        occasion: occasion.trim() || 'Celebration',
        fulfilment: {
          method: 'delivery',
          date: eventDate || '',
          time: 'Morning / Afternoon',
          address: deliveryAddress.trim() || 'Kampala, Uganda',
          notes: orderNotes.trim(),
        },
        notes: orderNotes.trim(),
      })

      clearCart()
      setIsReviewModalOpen(false)
      setSubmittedOrder(created)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      setFormError(err?.message || 'Failed to submit order request. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }, [
    clearCart,
    customerEmail,
    customerName,
    customerPhone,
    deliveryAddress,
    eventDate,
    items,
    occasion,
    orderNotes,
    totalUGX,
  ])

  useEffect(() => {
    submitCallbackRef.current = submitOrderToAtelier
  }, [submitOrderToAtelier])

  // Escape & body scroll lock for review modal
  useEffect(() => {
    if (!isReviewModalOpen) return undefined

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeModal()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isReviewModalOpen, closeModal])

  // Attach jQuery Validation when the order review modal mounts
  useEffect(() => {
    if (!isReviewModalOpen) return undefined

    let isMounted = true

    loadJQueryValidator().then(($) => {
      if (!isMounted || !formRef.current) return

      const validator = $(formRef.current).validate({
        errorElement: 'p',
        errorClass: 'jq-error text-xs font-sans text-red-300 mt-1.5',
        validClass: 'jq-valid',
        rules: {
          customerName: {
            required: true,
            minlength: 2,
            maxlength: 100,
            normalizer: (value) => value.trim(),
          },
          customerPhone: {
            required: true,
            ugPhone: true,
            normalizer: (value) => value.trim(),
          },
          customerEmail: {
            email: true,
            normalizer: (value) => value.trim(),
          },
          occasion: {
            maxlength: 120,
          },
          eventDate: {
            notPastDate: true,
          },
          deliveryAddress: {
            maxlength: 200,
          },
          orderNotes: {
            maxlength: 1000,
          },
        },
        messages: {
          customerName: {
            required: 'Please enter your full name.',
            minlength: 'Name should be at least 2 characters.',
          },
          customerPhone: {
            required: 'Please enter a telephone or WhatsApp number.',
          },
          customerEmail: {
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
          setFormError(
            count === 1
              ? 'Please complete the highlighted field before confirming.'
              : `Please review the ${count} highlighted fields before confirming.`
          )
        },
        submitHandler(_form, event) {
          event?.preventDefault()
          submitCallbackRef.current?.()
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
  }, [isReviewModalOpen])

  const handleFieldInput = (setter, event) => {
    setter(event.target.value)
    setFormError('')
    if (validatorRef.current && event.target.getAttribute('aria-invalid') === 'true') {
      validatorRef.current.element(event.target)
    }
  }

  return (
    <div className="w-full min-h-[80vh] bg-[#141210] text-brand-white font-sans py-16 sm:py-24 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {submittedOrder ? (
          /* ===================================================================
             ORDER CONFIRMATION PLINTH
             =================================================================== */
          <div className="bg-[#181512] border-l-2 border-primary-gold p-8 sm:p-12 lg:p-14 max-w-2xl mx-auto">
            <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-primary-gold mb-3">
              Celebration Request Received
            </p>
            <h1 className="font-serif font-normal text-3xl sm:text-4xl text-brand-white leading-tight mb-4">
              Thank You, <span className="italic text-primary-gold">{submittedOrder.customer?.name}</span>.
            </h1>
            <p className="text-sm text-gray-300 font-light leading-relaxed mb-8">
              Your cake request has been recorded for atelier review. Our Kampala team will confirm calendar availability and reach you on{' '}
              <strong className="text-champagne-gold font-medium">{submittedOrder.customer?.phone}</strong>.
            </p>

            <dl className="border-y border-white/10 py-6 mb-8 space-y-3 text-xs sm:text-sm">
              <div className="flex justify-between items-center gap-4">
                <dt className="text-gray-400 font-mono uppercase tracking-wider text-[11px]">
                  Reference Code
                </dt>
                <dd className="font-mono text-primary-gold font-semibold">
                  {submittedOrder.reference}
                </dd>
              </div>
              <div className="flex justify-between items-center gap-4">
                <dt className="text-gray-400">Status</dt>
                <dd className="text-champagne-gold font-mono text-xs uppercase tracking-wider">
                  Pending Atelier Review
                </dd>
              </div>
              <div className="flex justify-between items-center gap-4">
                <dt className="text-gray-400">Creations Requested</dt>
                <dd className="text-brand-white">
                  {submittedOrder.items?.length}{' '}
                  {submittedOrder.items?.length === 1 ? 'Creation' : 'Creations'}
                </dd>
              </div>
              {submittedOrder.fulfilment?.date && (
                <div className="flex justify-between items-center gap-4">
                  <dt className="text-gray-400">Celebration Date</dt>
                  <dd className="text-brand-white">{submittedOrder.fulfilment.date}</dd>
                </div>
              )}
              <div className="flex justify-between items-center gap-4 pt-3 border-t border-white/10">
                <dt className="text-gray-400 font-mono uppercase tracking-wider text-[11px]">
                  Estimated Total
                </dt>
                <dd className="font-serif text-xl text-primary-gold">
                  UGX {submittedOrder.estimatedTotalUGX?.toLocaleString()}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/creations"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs font-semibold uppercase tracking-[0.16em] min-h-[44px] transition-colors"
              >
                Explore More Creations &rarr;
              </Link>
              <button
                type="button"
                onClick={() => setSubmittedOrder(null)}
                className="px-6 py-3.5 rounded border border-white/15 text-gray-300 hover:border-primary-gold/60 hover:text-white text-xs font-medium uppercase tracking-[0.14em] min-h-[44px] cursor-pointer transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : items.length === 0 ? (
          /* ===================================================================
             EMPTY CART PLINTH
             =================================================================== */
          <div className="bg-[#181512] p-10 sm:p-16 max-w-2xl mx-auto text-center">
            <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-primary-gold mb-3">
              Atelier Basket
            </p>
            <h1 className="font-serif font-normal text-3xl sm:text-4xl text-brand-white mb-4">
              Your Celebration Request Is <span className="italic text-primary-gold">Empty</span>
            </h1>
            <p className="text-sm text-gray-300 font-light max-w-md mx-auto leading-relaxed mb-8">
              You have not added any cakes to your brief yet. Browse our signature collection or commission a bespoke tiered centerpiece.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/creations"
                className="inline-flex items-center justify-center px-8 py-4 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs font-semibold uppercase tracking-[0.16em] min-h-[44px] transition-colors"
              >
                Explore Creations &rarr;
              </Link>
              <Link
                to="/custom-cake"
                className="inline-flex items-center justify-center px-7 py-4 rounded border border-primary-gold/55 text-champagne-gold hover:bg-primary-gold/10 hover:border-primary-gold text-xs font-medium uppercase tracking-[0.16em] min-h-[44px] transition-colors"
              >
                Design Custom Cake
              </Link>
            </div>
          </div>
        ) : (
          /* ===================================================================
             ACTIVE CART — SCENE 04: TWIN MATTE CREATION PLINTHS
             =================================================================== */
          <div>
            <div className="text-center max-w-xl mx-auto mb-14">
              <p className="text-xs font-sans uppercase tracking-[0.26em] text-primary-gold mb-3">
                Cart Salon &bull; {totalCount} {totalCount === 1 ? 'Creation' : 'Creations'}
              </p>
              <h1 className="font-serif font-normal text-3xl sm:text-5xl text-brand-white">
                Reserved <span className="italic text-primary-gold">Creations</span>
              </h1>
            </div>

            <div
              className={`mb-12 ${
                items.length === 1
                  ? 'max-w-3xl mx-auto grid grid-cols-1'
                  : 'grid grid-cols-1 lg:grid-cols-2 gap-8'
              }`}
            >
              {items.map((item) => {
                const qty = item.quantity || 1
                return (
                  <article
                    key={item.id}
                    className="bg-[#181512] grid grid-cols-1 sm:grid-cols-12 items-stretch"
                  >
                    <div className="sm:col-span-5 overflow-hidden bg-[#141210]">
                      <img
                        src={item.image}
                        alt={item.imageAlt || item.title}
                        className="w-full h-auto block"
                      />
                    </div>
                    <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                      <div>
                        <p className="font-mono text-[11px] text-primary-gold tracking-[0.22em] mb-2">
                          {item.number}
                          {item.tierLabel ? ` · ${item.tierLabel}` : ''}
                        </p>
                        <h2 className="font-serif font-normal text-2xl text-brand-white leading-snug mb-2">
                          {item.title}
                        </h2>
                        {item.flavor && (
                          <p className="text-xs text-gray-300 font-light leading-relaxed mb-2">
                            {item.flavor}
                          </p>
                        )}
                        {item.specialNote && (
                          <p className="text-xs text-champagne-gold/85 italic mb-4">
                            Note: {item.specialNote}
                          </p>
                        )}
                        <p className="font-serif text-xl text-champagne-gold pt-2">
                          {formatUGX(item.priceUGX * qty)}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-4">
                        <div className="inline-flex items-center border border-white/15 rounded bg-[#141210]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            disabled={qty <= 1}
                            aria-label={`Decrease quantity for ${item.title}`}
                            className="px-3 py-2 text-xs font-mono text-gray-300 hover:text-primary-gold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed min-h-[38px]"
                          >
                            &minus;
                          </button>
                          <span className="px-3 text-xs font-mono text-brand-white min-w-[2rem] text-center">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            aria-label={`Increase quantity for ${item.title}`}
                            className="px-3 py-2 text-xs font-mono text-gray-300 hover:text-primary-gold cursor-pointer min-h-[38px]"
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="text-xs font-sans text-gray-400 hover:text-primary-gold underline underline-offset-4 cursor-pointer min-h-[38px]"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-gray-400 block">
                  Estimated Total ({totalCount} {totalCount === 1 ? 'item' : 'items'})
                </span>
                <p className="font-serif text-3xl text-primary-gold mt-1">
                  {totalFormatted}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/creations"
                  className="inline-flex items-center justify-center px-6 py-4 rounded border border-white/15 text-champagne-gold hover:border-primary-gold/60 hover:text-gold-highlight text-xs font-medium uppercase tracking-[0.16em] min-h-[44px] transition-colors"
                >
                  Continue Browsing
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setFormError('')
                    setIsReviewModalOpen(true)
                  }}
                  className="px-9 py-4 rounded bg-primary-gold text-[#141210] hover:bg-gold-highlight text-xs font-semibold uppercase tracking-[0.16em] min-h-[44px] cursor-pointer transition-colors"
                >
                  Request Order Review &rarr;
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ===================================================================
          ORDER REVIEW & CUSTOMER DETAILS MODAL (jQuery Validated)
          =================================================================== */}
      {isReviewModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85"
          onClick={closeModal}
        >
          <div
            className="w-full max-w-lg bg-[#181512] border border-white/10 flex flex-col max-h-[90vh]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between bg-[#141210]">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-primary-gold block mb-1">
                  Zuena Atelier &bull; Order Request
                </span>
                <h2 id="modal-title" className="font-serif font-normal text-xl text-brand-white">
                  Review &amp; Client Details
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModal}
                disabled={isSubmitting}
                className="text-gray-400 hover:text-primary-gold px-3 py-2 rounded border border-white/15 text-base leading-none cursor-pointer min-h-[40px]"
                aria-label="Close dialog"
              >
                &times;
              </button>
            </div>

            {/* Modal Body Form */}
            <form
              ref={formRef}
              id="cart-order-form"
              noValidate
              onSubmit={(e) => e.preventDefault()}
              className="p-6 sm:p-7 overflow-y-auto space-y-5"
            >
              {/* Quick Summary */}
              <div className="p-4 bg-[#141210] flex items-center justify-between text-xs font-sans">
                <div>
                  <span className="text-gray-400">Selection:</span>
                  <span className="text-champagne-gold font-medium ml-1.5">
                    {totalCount} {totalCount === 1 ? 'Cake' : 'Cakes'}
                  </span>
                </div>
                <div>
                  <span className="text-gray-400">Estimated Total:</span>
                  <span className="text-primary-gold font-serif text-base ml-1.5">
                    {totalFormatted}
                  </span>
                </div>
              </div>

              {formError && (
                <div
                  role="alert"
                  className="p-3.5 bg-red-950/60 border border-red-400/50 rounded text-xs text-red-200"
                >
                  {formError}
                </div>
              )}

              <div>
                <label
                  htmlFor="customer-name"
                  className="block text-[11px] font-mono uppercase tracking-[0.16em] text-champagne-gold/90 mb-1.5"
                >
                  Full Name <span className="text-primary-gold">*</span>
                </label>
                <input
                  id="customer-name"
                  name="customerName"
                  type="text"
                  placeholder="Your full name"
                  value={customerName}
                  onChange={(e) => handleFieldInput(setCustomerName, e)}
                  className="w-full bg-[#141210] border border-white/15 focus:border-primary-gold rounded px-4 py-3 text-sm text-brand-white placeholder-gray-500 min-h-[44px] focus:outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="customer-phone"
                    className="block text-[11px] font-mono uppercase tracking-[0.16em] text-champagne-gold/90 mb-1.5"
                  >
                    Phone / WhatsApp <span className="text-primary-gold">*</span>
                  </label>
                  <input
                    id="customer-phone"
                    name="customerPhone"
                    type="tel"
                    placeholder="+256 7..."
                    value={customerPhone}
                    onChange={(e) => handleFieldInput(setCustomerPhone, e)}
                    className="w-full bg-[#141210] border border-white/15 focus:border-primary-gold rounded px-4 py-3 text-sm text-brand-white placeholder-gray-500 min-h-[44px] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="customer-email"
                    className="block text-[11px] font-mono uppercase tracking-[0.16em] text-champagne-gold/90 mb-1.5"
                  >
                    Email (Optional)
                  </label>
                  <input
                    id="customer-email"
                    name="customerEmail"
                    type="email"
                    placeholder="you@example.com"
                    value={customerEmail}
                    onChange={(e) => handleFieldInput(setCustomerEmail, e)}
                    className="w-full bg-[#141210] border border-white/15 focus:border-primary-gold rounded px-4 py-3 text-sm text-brand-white placeholder-gray-500 min-h-[44px] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="order-occasion"
                    className="block text-[11px] font-mono uppercase tracking-[0.16em] text-champagne-gold/90 mb-1.5"
                  >
                    Occasion / Celebration
                  </label>
                  <input
                    id="order-occasion"
                    name="occasion"
                    type="text"
                    placeholder="e.g. Wedding Reception"
                    value={occasion}
                    onChange={(e) => handleFieldInput(setOccasion, e)}
                    className="w-full bg-[#141210] border border-white/15 focus:border-primary-gold rounded px-4 py-3 text-sm text-brand-white placeholder-gray-500 min-h-[44px] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="event-date"
                    className="block text-[11px] font-mono uppercase tracking-[0.16em] text-champagne-gold/90 mb-1.5"
                  >
                    Celebration Date
                  </label>
                  <input
                    id="event-date"
                    name="eventDate"
                    type="date"
                    min={todayStr}
                    value={eventDate}
                    onChange={(e) => handleFieldInput(setEventDate, e)}
                    style={{ colorScheme: 'dark' }}
                    className="w-full bg-[#141210] border border-white/15 focus:border-primary-gold rounded px-4 py-3 text-sm text-brand-white min-h-[44px] focus:outline-none transition-colors cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="delivery-address"
                  className="block text-[11px] font-mono uppercase tracking-[0.16em] text-champagne-gold/90 mb-1.5"
                >
                  Delivery Venue or Area
                </label>
                <input
                  id="delivery-address"
                  name="deliveryAddress"
                  type="text"
                  placeholder="e.g. Speke Resort Munyonyo, Kampala"
                  value={deliveryAddress}
                  onChange={(e) => handleFieldInput(setDeliveryAddress, e)}
                  className="w-full bg-[#141210] border border-white/15 focus:border-primary-gold rounded px-4 py-3 text-sm text-brand-white placeholder-gray-500 min-h-[44px] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="order-notes"
                  className="block text-[11px] font-mono uppercase tracking-[0.16em] text-champagne-gold/90 mb-1.5"
                >
                  Special Notes or Inscription
                </label>
                <textarea
                  id="order-notes"
                  name="orderNotes"
                  rows={2}
                  placeholder="Custom topper wording, venue coordination notes..."
                  value={orderNotes}
                  onChange={(e) => handleFieldInput(setOrderNotes, e)}
                  className="w-full bg-[#141210] border border-white/15 focus:border-primary-gold rounded px-4 py-3 text-sm text-brand-white placeholder-gray-500 focus:outline-none transition-colors resize-none"
                />
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={isSubmitting}
                  className="px-5 py-3 rounded border border-white/15 text-gray-300 hover:border-white/40 hover:text-white text-xs font-medium uppercase tracking-[0.14em] min-h-[44px] cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-7 py-3 rounded bg-primary-gold hover:bg-gold-highlight text-[#141210] text-xs font-semibold uppercase tracking-[0.16em] min-h-[44px] cursor-pointer transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? 'Submitting Request...' : 'Confirm & Send to Atelier'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
