import { SITE } from '../constants/site'
import { siteConfig } from '../config/siteConfig'

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const PLACEHOLDER_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY'

function getAccessKey() {
  const envKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()
  if (envKey && envKey !== PLACEHOLDER_KEY) return envKey

  const configKey = (siteConfig.web3FormsKey || SITE.web3formsAccessKey || '').trim()
  if (configKey && configKey !== PLACEHOLDER_KEY) return configKey

  return ''
}

/**
 * Submits a payload to Web3Forms.
 * @param {Record<string, unknown>} payload - form fields
 * @param {string} subject - email subject line shown in the notification
 * @returns {Promise<{success: boolean, message: string}>}
 */
export async function submitToWeb3Forms(payload, subject) {
  const accessKey = getAccessKey()
  if (!accessKey) {
    return {
      success: false,
      message: 'Form backend is not configured. Please set VITE_WEB3FORMS_ACCESS_KEY.',
    }
  }

  const senderName = payload.fullName || payload.name || SITE.name
  const body = {
    access_key: accessKey,
    subject,
    from_name: senderName,
    ...(payload.email ? { replyto: payload.email } : {}),
    ...payload,
  }

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    })

    const result = await response.json()

    if (response.ok && result.success) {
      return { success: true, message: result.message || 'Submitted successfully.' }
    }
    return { success: false, message: result.message || 'Something went wrong. Please try again.' }
  } catch (error) {
    console.error('Web3Forms submission failed:', error)
    return { success: false, message: 'Network error. Please check your connection and try again.' }
  }
}
