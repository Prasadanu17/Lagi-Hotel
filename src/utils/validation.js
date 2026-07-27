export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export function isValidPhone(value) {
  return /^[+]?[\d\s()-]{7,16}$/.test(value)
}

/**
 * Validates a set of required fields on a form-state object.
 * Returns an object mapping field name -> error message (only for invalid fields).
 */
export function validateRequired(values, requiredFields) {
  const errors = {}
  requiredFields.forEach((field) => {
    if (!values[field] || !String(values[field]).trim()) {
      errors[field] = 'This field is required'
    }
  })
  if (values.email && !isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address'
  }
  if (values.phone && !isValidPhone(values.phone)) {
    errors.phone = 'Enter a valid phone number'
  }
  return errors
}
