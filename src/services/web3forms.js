import { SITE } from '../constants/site'

/**
 * Submits a payload to Web3Forms.
 * @param {Record<string, string>} payload - form fields
 * @param {string} subject - email subject line shown in the notification
 * @returns {Promise<{success: boolean, message: string}>}
 */
export async function submitToWeb3Forms(payload, subject) {
  const body = {
    access_key: SITE.web3formsAccessKey,
    subject,
    from_name: SITE.name,
    ...payload,
  }

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    })

    const result = await response.json()

    if (result.success) {
      return { success: true, message: result.message || 'Submitted successfully.' }
    }
    return { success: false, message: result.message || 'Something went wrong. Please try again.' }
  } catch (error) {
    console.error('Web3Forms submission failed:', error)
    return { success: false, message: 'Network error. Please check your connection and try again.' }
  }
}
