export async function api(path, body) {
  let response
  try {
    response = await fetch('/api' + path, body === undefined ? {} : {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
    })
  } catch {
    throw new Error('Vercel could not reach the API route. Check the deployment logs and backend URL.')
  }
  const contentType = response.headers.get('content-type') || ''
  const data = contentType.includes('application/json') ? await response.json().catch(() => ({})) : {}
  if (!response.ok) {
    const detail = typeof data.detail === 'string' ? data.detail : ''
    if (response.status === 503 && detail.includes('VERICITE_BACKEND_URL')) {
      throw new Error('Backend is not connected. Set VERICITE_BACKEND_URL in Vercel project settings to a public HTTPS FastAPI server, then redeploy.')
    }
    if (response.status === 502) throw new Error('Vercel cannot reach the configured backend. Check VERICITE_BACKEND_URL and confirm the backend is running.')
    throw new Error(detail || `API request failed with status ${response.status}.`)
  }
  if (!contentType.includes('application/json')) throw new Error('The API returned an unexpected response. Check the backend deployment.')
  return data
}
