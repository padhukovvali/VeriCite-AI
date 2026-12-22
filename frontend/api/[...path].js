export default async function handler(req, res) {
  const base = process.env.VERICITE_BACKEND_URL
  if (!base) {
    return res.status(503).json({
      detail: 'Connect VERICITE_BACKEND_URL in Vercel project settings to enable document tools.'
    })
  }
  if (!['GET', 'POST'].includes(req.method)) {
    return res.status(405).json({ detail: 'Method not allowed.' })
  }
  try {
    const incoming = new URL(req.url, 'http://localhost')
    const target = base.replace(/\/$/, '') + incoming.pathname + incoming.search
    const headers = {}
    if (req.headers['content-type']) headers['content-type'] = req.headers['content-type']
    let body
    if (req.method === 'POST') {
      if (Buffer.isBuffer(req.body) || typeof req.body === 'string') body = req.body
      else if (req.body != null) body = JSON.stringify(req.body)
    }
    const upstream = await fetch(target, { method: req.method, headers, body })
    const contentType = upstream.headers.get('content-type')
    if (contentType) res.setHeader('Content-Type', contentType)
    return res.status(upstream.status).send(Buffer.from(await upstream.arrayBuffer()))
  } catch {
    return res.status(502).json({ detail: 'The configured VeriCite backend could not be reached.' })
  }
}
