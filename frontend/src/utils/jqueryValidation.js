import $ from 'jquery'

let loaderPromise = null

/**
 * Format a Date instance into local YYYY-MM-DD for HTML date inputs and comparisons.
 * Avoids UTC midnight shifts ahead of or behind Africa/Kampala (UTC+3).
 */
export function getLocalDateString(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * Load jQuery Validation once with window.$ / window.jQuery attached for UMD interop,
 * and register custom studio validation methods.
 */
export async function loadJQueryValidator() {
  if (typeof window !== 'undefined') {
    window.$ = window.$ || $
    window.jQuery = window.jQuery || $
  }

  if (!loaderPromise) {
    loaderPromise = import('jquery-validation').then(() => {
      if (!$.validator.methods.notPastDate) {
        $.validator.addMethod(
          'notPastDate',
          function notPastDate(value) {
            if (!value) return true
            return value >= getLocalDateString()
          },
          'Please select today or a future celebration date.'
        )
      }

      if (!$.validator.methods.ugPhone) {
        $.validator.addMethod(
          'ugPhone',
          function ugPhone(value, element) {
            if (this.optional(element)) return true
            const cleaned = value.trim()
            if (!/^\+?[0-9\s\-()]{9,20}$/.test(cleaned)) return false
            const digits = cleaned.replace(/\D/g, '')
            return digits.length >= 9 && digits.length <= 15
          },
          'Please enter a valid telephone or WhatsApp number (9 to 15 digits).'
        )
      }

      return $
    })
  }

  return loaderPromise
}
