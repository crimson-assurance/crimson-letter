'use strict'

const host = process.env.BACKEND_HOST || 'localhost'
const port = process.env.BACKEND_PORT || 8080
const protocol = process.env.BACKEND_PROTOCOL || 'http'
const baseUrl = `${protocol}://${host}:${port}`

const request = async (path, options = {}) => {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 3000)

  try {
    const res = await fetch(`${baseUrl}${path}`, {
      ...options,
      signal: controller.signal,
    })
    if (!res.ok) throw new Error(`Backend: ${res.status} ${res.statusText}`)
    return await res.json()
  } finally {
    clearTimeout(timeout)
  }
}

exports.contracts = (id) => request(`/vertraege?partnerId=${id}`)
exports.templates = (contractId) => request(`/vertrag/${contractId}/briefvorlagen`)
exports.recipients = (contractId) => request(`/vertrag/${contractId}/briefempfaenger`)
