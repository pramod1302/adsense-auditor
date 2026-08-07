import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'dev-audit-api',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          const requestUrl = req.url ? new URL(req.url, 'http://localhost') : null

          if (!requestUrl || requestUrl.pathname !== '/api/audit') {
            return next()
          }

          if (req.method === 'OPTIONS') {
            res.setHeader('Access-Control-Allow-Origin', '*')
            res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
            res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
            res.statusCode = 200
            res.end()
            return
          }

          if (req.method !== 'GET') {
            res.statusCode = 405
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.end(JSON.stringify({ error: 'Method not allowed' }))
            return
          }

          const targetUrl = requestUrl.searchParams.get('url')
          if (!targetUrl) {
            res.statusCode = 400
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.end(JSON.stringify({ error: 'Missing url parameter' }))
            return
          }

          const requestHeaders = {
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.5',
            'Cache-Control': 'no-cache',
          }

          const pathExists = async (baseUrl: string, paths: string[]) => {
            for (const path of paths) {
              try {
                const controller = new AbortController()
                const timeoutId = setTimeout(() => controller.abort(), 4000)

                const response = await fetch(baseUrl + path, {
                  method: 'GET',
                  headers: requestHeaders,
                  redirect: 'follow',
                  signal: controller.signal,
                })

                clearTimeout(timeoutId)

                if (response.status >= 200 && response.status < 400) {
                  return true
                }
              } catch {
                continue
              }
            }

            return false
          }

          try {
            const response = await fetch(targetUrl, { headers: requestHeaders })

            if (!response.ok) {
              res.statusCode = response.status
              res.setHeader('Content-Type', 'application/json; charset=utf-8')
              res.end(
                JSON.stringify({
                  error: `Target site returned status: ${response.status} ${response.statusText}`,
                }),
              )
              return
            }

            const html = await response.text()

            if (!html || html.trim().length < 100) {
              res.statusCode = 400
              res.setHeader('Content-Type', 'application/json; charset=utf-8')
              res.end(
                JSON.stringify({ error: 'Target website returned empty or insufficient content.' }),
              )
              return
            }

            const [privacy, terms, about, contact] = await Promise.all([
              pathExists(targetUrl, [
                '/privacy',
                '/privacy-policy',
                '/privacy-policy.html',
                '/privacy-policy.php',
                '/privacy.html',
                '/privacy.php',
                '/gdpr',
              ]),
              pathExists(targetUrl, [
                '/terms',
                '/terms-of-service',
                '/terms-of-service.html',
                '/terms.html',
                '/terms.php',
                '/terms-and-conditions',
                '/tos',
                '/terms-of-use',
              ]),
              pathExists(targetUrl, [
                '/about',
                '/about-us',
                '/about.html',
                '/about.php',
                '/about-me',
                '/our-story',
              ]),
              pathExists(targetUrl, [
                '/contact',
                '/contact-us',
                '/contact.html',
                '/contact.php',
                '/contact-me',
                '/support',
                '/help',
              ]),
            ])

            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.setHeader('Access-Control-Allow-Origin', '*')
            res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
            res.end(JSON.stringify({ html, pathChecks: { privacy, terms, about, contact } }))
          } catch (error) {
            const message = error instanceof Error ? error.message : 'Unknown network error'
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.end(JSON.stringify({ error: `Failed to fetch website: ${message}` }))
          }
        })
      },
    },
  ],
})
