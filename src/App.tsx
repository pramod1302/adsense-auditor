import React, { useState } from 'react'
import { 
  CheckCircle2, 
  XCircle, 
  Loader2, 
  Search, 
  Globe2, 
  FileText, 
  ExternalLink,
  Sparkles,
  RefreshCw,
  AlertCircle,
  Calculator,
  DollarSign,
  Award,
  Menu,
  X
} from 'lucide-react'

// Import local asset logo
import logo from './assets/logo.png'

interface CheckResult {
  id: string
  name: string
  passed: boolean
  message: string
  recommendation?: string
}

interface AuditData {
  score: number
  domain: string
  wordCount: number
  checks: CheckResult[]
  timestamp: string
}

type TierRegion = 'tier1' | 'global' | 'asia'
type NicheCategory = 'finance' | 'tech' | 'health' | 'general'

export default function App() {
  const [urlInput, setUrlInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [loadingStage, setLoadingStage] = useState('')
  const [auditResults, setAuditResults] = useState<AuditData | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // AdSense Calculator States
  const [pageviews, setPageviews] = useState<number>(50000)
  const [tierRegion, setTierRegion] = useState<TierRegion>('tier1')
  const [nicheCategory, setNicheCategory] = useState<NicheCategory>('tech')

  // Calculate RPM & Earnings based on Region and Niche
  const calculateEstimatedRpm = () => {
    const baseRpmMap: Record<TierRegion, Record<NicheCategory, number>> = {
      tier1: { finance: 28.50, tech: 14.20, health: 12.80, general: 4.50 },
      global: { finance: 12.00, tech: 7.50, health: 6.20, general: 2.10 },
      asia: { finance: 8.50, tech: 4.20, health: 3.80, general: 1.20 }
    }
    return baseRpmMap[tierRegion][nicheCategory]
  }

  const estimatedRpm = calculateEstimatedRpm()
  const estimatedMonthlyEarnings = (pageviews / 1000) * estimatedRpm
  const minimumThreshold = 100 // AdSense minimum payout threshold ($100 USD)
  const percentToPayout = Math.min(Math.round((estimatedMonthlyEarnings / minimumThreshold) * 100), 100)

  const fetchRawHtml = async (targetUrl: string): Promise<string> => {
    const encoded = encodeURIComponent(targetUrl)
    const proxyEndpoints = [
      `https://api.allorigins.win/raw?url=${encoded}`,
      `https://corsproxy.io/?${encoded}`,
      `https://api.codetabs.com/v1/proxy?quest=${encoded}`
    ]

    for (const proxyUrl of proxyEndpoints) {
      try {
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 6000)

        const response = await fetch(proxyUrl, { signal: controller.signal })
        clearTimeout(timeoutId)

        if (response.ok) {
          const html = await response.text()
          if (html && html.trim().length > 150) {
            return html
          }
        }
      } catch {
        continue
      }
    }

    throw new Error(
      'Unable to fetch website HTML. Please check your connection or try again later.'
    )
  }

  const normalizeUrl = (input: string): string => {
    let url = input.trim()
    
    if (!/^https?:\/\//i.test(url)) {
      url = 'https://' + url
    }
    
    try {
      const parsed = new URL(url)
      const hostname = parsed.hostname
      
      if (!hostname.startsWith('www.') && hostname.split('.').length === 2) {
        parsed.hostname = 'www.' + hostname
      }
      
      return parsed.toString()
    } catch {
      if (!url.startsWith('http')) {
        return 'https://www.' + url
      }
      return url
    }
  }

  const checkDirectPath = async (baseUrl: string, paths: string[]): Promise<boolean> => {
    const domains = [
      baseUrl,
      baseUrl.replace('https://www.', 'https://'),
      baseUrl.replace('http://www.', 'http://')
    ]
    
    const uniqueDomains = [...new Set(domains)]
    
    for (const domain of uniqueDomains) {
      for (const path of paths) {
        try {
          const testUrl = domain + path
          const controller = new AbortController()
          const timeoutId = setTimeout(() => controller.abort(), 3000)
          const response = await fetch(testUrl, { 
            signal: controller.signal,
            mode: 'no-cors'
          })
          clearTimeout(timeoutId)
          
          if (response.type === 'opaque' || response.type === 'basic' || response.type === 'cors') {
            return true
          }
        } catch {
          continue
        }
      }
    }
    return false
  }

  const analyzeWebsite = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    if (!urlInput.trim()) return

    setIsLoading(true)
    setErrorMsg(null)
    setAuditResults(null)
    setLoadingStage('Connecting to target domain...')

    try {
      const formattedUrl = normalizeUrl(urlInput)
      const parsedUrl = new URL(formattedUrl)
      const domainName = parsedUrl.hostname.replace(/^www\./, '')
      const baseUrl = parsedUrl.origin

      setLoadingStage(`Fetching HTML structure for ${domainName}...`)
      const rawHtml = await fetchRawHtml(baseUrl)

      setLoadingStage('Analyzing links with expanded fuzzy matchers...')

      const parser = new DOMParser()
      const doc = parser.parseFromString(rawHtml, 'text/html')

      const links = Array.from(doc.querySelectorAll('a')).map(a => {
        const href = (a.getAttribute('href') || '').toLowerCase().replace(/[-_]/g, '')
        const text = (a.textContent || '').toLowerCase().replace(/[-_]/g, '')
        return { href, text, rawHref: a.getAttribute('href') || '' }
      })

      const bodyText = doc.body ? doc.body.textContent || '' : ''

      const hasLinkMatch = (keywords: string[]) => {
        return keywords.some(kw => {
          const cleanKw = kw.replace(/[-_]/g, '')
          return links.some(link => 
            link.href.includes(cleanKw) || 
            link.text.includes(cleanKw) ||
            link.rawHref.toLowerCase().includes(kw.toLowerCase())
          )
        })
      }

      const hasPrivacy = hasLinkMatch([
        'privacy', 'privacypolicy', 'datapolicy', 'dataprotection', 
        'privacystatement', 'gdpr', 'cookiepolicy', 'privacynotice',
        'legal', 'disclaimer', 'privacypolicies', 'datacollection',
        'personaldata', 'cookies'
      ])

      const hasTerms = hasLinkMatch([
        'terms', 'termsofservice', 'termsofuse', 'tos', 'conditions', 
        'useragreement', 'legalterms', 'termandconditions', 
        'termscondition', 't&c', 'tc', 'termsandconditions',
        'termofservice', 'termofuse', 'legalnotice'
      ])

      const hasAbout = hasLinkMatch([
        'about', 'aboutus', 'whoweare', 'ourstory', 'companyinfo', 
        'publisher', 'overview', 'aboutme', 'aboutthisblog',
        'aboutpage', 'story', 'abouttheauthor', 'team',
        'ourcompany', 'aboutwebsite', 'whoami'
      ])

      const hasContact = hasLinkMatch([
        'contact', 'contactus', 'reachus', 'getintouch', 'support', 
        'helpcenter', 'feedback', 'contactinfo', 'emailus',
        'writeus', 'talktous', 'contactform', 'reachout',
        'contactme', 'contactpage', 'gethelp', 'questions'
      ])

      let directPrivacy = false
      let directTerms = false
      let directAbout = false
      let directContact = false

      if (!hasPrivacy) {
        directPrivacy = await checkDirectPath(baseUrl, [
          '/privacy', '/privacy-policy', '/privacy-policy.html', 
          '/privacy-policy.php', '/privacy-policy.asp',
          '/privacy.html', '/privacy.php', '/gdpr'
        ])
      }

      if (!hasTerms) {
        directTerms = await checkDirectPath(baseUrl, [
          '/terms', '/terms-of-service', '/terms-of-service.html',
          '/terms.html', '/terms.php', '/terms-and-conditions',
          '/tos', '/terms-of-use', '/terms-conditions'
        ])
      }

      if (!hasAbout) {
        directAbout = await checkDirectPath(baseUrl, [
          '/about', '/about-us', '/about.html', '/about.php',
          '/about-me', '/about-me.html', '/our-story'
        ])
      }

      if (!hasContact) {
        directContact = await checkDirectPath(baseUrl, [
          '/contact', '/contact-us', '/contact.html', '/contact.php',
          '/contact-me', '/contact-page', '/support', '/help'
        ])
      }

      const footer = doc.querySelector('footer')
      const footerLinks = footer ? Array.from(footer.querySelectorAll('a')).map(a => 
        (a.textContent || '').toLowerCase()
      ) : []

      const hasFooterPrivacy = footerLinks.some(text => 
        text.includes('privacy') || text.includes('policy')
      )
      const hasFooterTerms = footerLinks.some(text => 
        text.includes('terms') || text.includes('conditions')
      )
      const hasFooterAbout = footerLinks.some(text => 
        text.includes('about') || text.includes('company')
      )
      const hasFooterContact = footerLinks.some(text => 
        text.includes('contact') || text.includes('support')
      )

      const wordCount = bodyText.trim().split(/\s+/).filter(Boolean).length
      const hasGoodLength = wordCount > 200
      
      const titleTag = doc.querySelector('title')?.textContent || ''
      const hasMetaTitle = titleTag.trim().length > 3

      const metaDescription = doc.querySelector('meta[name="description"]')?.getAttribute('content') || ''
      const hasMetaDescription = metaDescription.trim().length > 10

      const hasViewport = doc.querySelector('meta[name="viewport"]') !== null
      const hasHttps = baseUrl.startsWith('https://')

      const privacyFinal = hasPrivacy || directPrivacy || hasFooterPrivacy
      const termsFinal = hasTerms || directTerms || hasFooterTerms
      const aboutFinal = hasAbout || directAbout || hasFooterAbout
      const contactFinal = hasContact || directContact || hasFooterContact

      const checks: CheckResult[] = [
        {
          id: 'reachability',
          name: 'Website Reachability',
          passed: true,
          message: `Successfully reached and parsed HTML from ${domainName}.`,
          recommendation: 'Ensure high uptime and HTTPS protocol enforcement.'
        },
        {
          id: 'https',
          name: 'HTTPS Security Protocol',
          passed: hasHttps,
          message: hasHttps ? '✓ Secure HTTPS connection detected.' : '✗ Website uses HTTP (insecure).',
          recommendation: hasHttps ? undefined : 'Google requires HTTPS for AdSense. Install an SSL certificate.'
        },
        {
          id: 'privacy',
          name: 'Privacy Policy Page',
          passed: privacyFinal,
          message: privacyFinal 
            ? '✓ Privacy policy detected.' 
            : '✗ No Privacy Policy link or page found.',
          recommendation: privacyFinal ? undefined : 'Google AdSense mandates a visible Privacy Policy detailing cookie usage and advertising disclosures. Common paths: /privacy, /privacy-policy'
        },
        {
          id: 'terms',
          name: 'Terms of Service Page',
          passed: termsFinal,
          message: termsFinal 
            ? '✓ Terms of Service detected.' 
            : '✗ No Terms of Service link or page found.',
          recommendation: termsFinal ? undefined : 'Add a Terms & Conditions page to establish site usage rules. Common paths: /terms, /terms-of-service'
        },
        {
          id: 'about',
          name: 'About Us / Publisher Info',
          passed: aboutFinal,
          message: aboutFinal 
            ? '✓ About section/page found.' 
            : '✗ No About page link or page found.',
          recommendation: aboutFinal ? undefined : 'Create an About Us page detailing your background, publisher details, and editorial mission. Common paths: /about, /about-us'
        },
        {
          id: 'contact',
          name: 'Contact Channel',
          passed: contactFinal,
          message: contactFinal 
            ? '✓ Contact channel or page detected.' 
            : '✗ No Contact link or page found.',
          recommendation: contactFinal ? undefined : 'Provide clear contact methods (contact form or email) for user and advertiser communication. Common paths: /contact, /contact-us'
        },
        {
          id: 'content_depth',
          name: 'Content Depth & Quantity',
          passed: hasGoodLength,
          message: hasGoodLength 
            ? `✓ Extracted approximately ${wordCount} words on homepage.` 
            : `✗ Low content depth detected (~${wordCount} words).`,
          recommendation: hasGoodLength ? undefined : 'AdSense requires substantial, high-quality content. Aim for at least 200-300 words on the homepage.'
        },
        {
          id: 'meta_title',
          name: 'SEO Title Metadata',
          passed: hasMetaTitle,
          message: hasMetaTitle 
            ? `✓ Title tag found: "${titleTag.slice(0, 45)}${titleTag.length > 45 ? '...' : ''}"` 
            : '✗ Missing or empty <title> tag.',
          recommendation: hasMetaTitle ? undefined : 'Add an explicit, descriptive <title> tag for search engine indexing.'
        },
        {
          id: 'meta_description',
          name: 'Meta Description Tag',
          passed: hasMetaDescription,
          message: hasMetaDescription 
            ? `✓ Meta description found (${metaDescription.length} characters).` 
            : '✗ Missing meta description.',
          recommendation: hasMetaDescription ? undefined : 'Add a meta description (150-160 characters) for better SEO.'
        },
        {
          id: 'mobile_viewport',
          name: 'Mobile Responsive Viewport',
          passed: hasViewport,
          message: hasViewport 
            ? '✓ Viewport meta tag found (mobile responsive).' 
            : '✗ Missing viewport meta tag.',
          recommendation: hasViewport ? undefined : 'Add <meta name="viewport" content="width=device-width, initial-scale=1.0"> for mobile optimization.'
        }
      ]

      const passedCount = checks.filter(c => c.passed).length
      const calculatedScore = Math.round((passedCount / checks.length) * 100)

      setAuditResults({
        score: calculatedScore,
        domain: domainName,
        wordCount,
        checks,
        timestamp: new Date().toLocaleTimeString()
      })

    } catch (err: unknown) {
      setErrorMsg((err as Error).message || 'Failed to fetch website contents.')
    } finally {
      setIsLoading(false)
      setLoadingStage('')
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      {/* Sticky Header with Imported Logo */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={logo} 
              alt="AdSense Auditor Logo" 
              className="h-9 w-auto object-contain rounded-lg"
            />
            <span className="font-bold text-lg text-slate-900 tracking-tight hidden sm:block">
              AdSense Auditor
            </span>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="/" className="text-blue-600">Home</a>
            <a href="/about" className="text-slate-600 hover:text-blue-600 transition-colors">About</a>
            <a href="/privacy" className="text-slate-600 hover:text-blue-600 transition-colors">Privacy</a>
            <a href="/terms" className="text-slate-600 hover:text-blue-600 transition-colors">Terms</a>
            <a href="/contact" className="text-slate-600 hover:text-blue-600 transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://support.google.com/adsense/answer/9724"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex text-xs font-medium text-slate-500 hover:text-blue-600 transition-colors items-center gap-1"
            >
              AdSense Guidelines
              <ExternalLink className="w-3 h-3" />
            </a>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 py-4 px-4 space-y-3">
            <a href="/" className="block text-sm font-medium text-blue-600 hover:bg-slate-50 px-3 py-2 rounded-lg">Home</a>
            <a href="/about" className="block text-sm font-medium text-slate-600 hover:bg-slate-50 px-3 py-2 rounded-lg">About</a>
            <a href="/privacy" className="block text-sm font-medium text-slate-600 hover:bg-slate-50 px-3 py-2 rounded-lg">Privacy Policy</a>
            <a href="/terms" className="block text-sm font-medium text-slate-600 hover:bg-slate-50 px-3 py-2 rounded-lg">Terms of Service</a>
            <a href="/contact" className="block text-sm font-medium text-slate-600 hover:bg-slate-50 px-3 py-2 rounded-lg">Contact</a>
          </div>
        )}
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8 md:py-12 flex flex-col gap-8">
        
        {/* Hero Section */}
        <section className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> Site Audit & Monetization Calculator
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Is your website ready for <span className="text-blue-600">Google AdSense</span>?
          </h1>
          <p className="text-sm md:text-base text-slate-600">
            Automatically audit your website compliance and calculate estimated earnings toward the $100 payout threshold.
          </p>
        </section>

        {/* Audit Search Form */}
        <section className="max-w-xl w-full mx-auto">
          <form onSubmit={analyzeWebsite} className="relative">
            <div className="flex flex-col sm:flex-row gap-2.5 p-2 bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 transition-all">
              <div className="relative flex-1 flex items-center">
                <Globe2 className="w-5 h-5 text-slate-400 absolute left-3.5 pointer-events-none" />
                <input
                  type="text"
                  placeholder="enter website URL (e.g., wikipedia.org)"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  disabled={isLoading}
                  className="w-full pl-11 pr-4 py-3 bg-transparent text-slate-900 text-sm focus:outline-none placeholder:text-slate-400"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={isLoading || !urlInput.trim()}
                className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-medium text-sm rounded-xl transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 flex-shrink-0"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Analyzing</span>
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    <span>Audit Site</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Loading Indicator */}
          {isLoading && (
            <div className="mt-4 p-4 bg-white rounded-xl border border-slate-200 flex items-center gap-3 text-sm text-slate-600 shadow-sm animate-pulse">
              <Loader2 className="w-4 h-4 text-blue-600 animate-spin flex-shrink-0" />
              <span>{loadingStage}</span>
            </div>
          )}

          {/* Error Notice */}
          {errorMsg && (
            <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-sm flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">CORS Fetch Failure</p>
                  <p className="text-amber-800 text-xs mt-0.5">{errorMsg}</p>
                </div>
              </div>
              <button 
                onClick={() => analyzeWebsite()} 
                className="text-xs font-semibold text-amber-900 underline flex items-center gap-1 hover:text-amber-950 flex-shrink-0"
              >
                <RefreshCw className="w-3 h-3" /> Retry
              </button>
            </div>
          )}
        </section>

        {/* Audit Results Panel */}
        {auditResults && (
          <section className="space-y-6 animate-in fade-in duration-300">
            {/* Score Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Audit Target</span>
                <h2 className="text-2xl font-bold text-slate-900 flex items-center justify-center md:justify-start gap-2">
                  {auditResults.domain}
                  <a 
                    href={`https://${auditResults.domain}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-blue-600 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </h2>
                <p className="text-xs text-slate-500">Audited at {auditResults.timestamp}</p>
              </div>

              {/* Score Display */}
              <div className="flex items-center gap-4 bg-slate-50 px-6 py-4 rounded-2xl border border-slate-100">
                <div className="text-center">
                  <div className={`text-4xl font-extrabold tracking-tight ${
                    auditResults.score >= 80 ? 'text-emerald-600' :
                    auditResults.score >= 60 ? 'text-amber-600' : 'text-rose-600'
                  }`}>
                    {auditResults.score}%
                  </div>
                  <span className="text-xs font-medium text-slate-500">Approval Score</span>
                </div>
              </div>
            </div>

            {/* Checklist Results Table */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="p-5 border-b border-slate-100 bg-slate-50/50">
                <h3 className="font-semibold text-slate-900 text-sm">Automated Inspection Checklist</h3>
              </div>
              <div className="divide-y divide-slate-100">
                {auditResults.checks.map((check) => (
                  <div key={check.id} className="p-4 md:p-5 flex items-start gap-4 hover:bg-slate-50/50 transition-colors">
                    {check.passed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-sm font-semibold text-slate-900">{check.name}</h4>
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          check.passed ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                        }`}>
                          {check.passed ? 'Passed' : 'Action Req.'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">{check.message}</p>
                      {check.recommendation && (
                        <p className="text-xs text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-100 mt-2">
                          <strong className="text-slate-700">Recommendation:</strong> {check.recommendation}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* AdSense Earnings & Minimum Payout Estimator Widget */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 flex-wrap gap-2">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900">AdSense Earnings & Minimum Payout Estimator</h3>
                <p className="text-xs text-slate-500">How much traffic do you need to hit Google's $100 payment threshold?</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-semibold">
              <Award className="w-3.5 h-3.5" /> Min. Payout: $100.00
            </div>
          </div>

          {/* Calculator Controls */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Pageviews Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Monthly Pageviews</label>
                <span className="text-sm font-bold text-blue-600">{pageviews.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="5000"
                max="250000"
                step="5000"
                value={pageviews}
                onChange={(e) => setPageviews(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>5k views</span>
                <span>250k views</span>
              </div>
            </div>

            {/* Region Select */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Target Region</label>
              <select
                value={tierRegion}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setTierRegion(e.target.value as TierRegion)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:border-blue-500"
              >
                <option value="tier1">Tier 1 (USA, UK, Canada, Australia)</option>
                <option value="global">Tier 2 (Europe, South America, Middle East)</option>
                <option value="asia">Tier 3 (India, SE Asia, Africa)</option>
              </select>
            </div>

            {/* Niche Select */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Website Niche</label>
              <select
                value={nicheCategory}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setNicheCategory(e.target.value as NicheCategory)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:border-blue-500"
              >
                <option value="finance">Finance, Insurance & Tech ($$$)</option>
                <option value="tech">Software, Tech & Business ($$)</option>
                <option value="health">Health, Fitness & Lifestyle ($$)</option>
                <option value="general">News, Entertainment & Blogs ($)</option>
              </select>
            </div>
          </div>

          {/* Calculator Readout & Threshold Bar */}
          <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left flex-1">
              <span className="text-xs font-medium text-slate-500">Estimated Monthly Earnings</span>
              <div className="text-3xl font-black text-slate-900 flex items-center justify-center md:justify-start gap-1">
                <DollarSign className="w-6 h-6 text-emerald-600 -mr-1" />
                {estimatedMonthlyEarnings.toFixed(2)}
                <span className="text-xs font-normal text-slate-400">/ month</span>
              </div>
              <p className="text-[11px] text-slate-500">
                Estimated RPM: <strong className="text-slate-700">${estimatedRpm.toFixed(2)}</strong> per 1,000 pageviews
              </p>
            </div>

            {/* Threshold Progress Bar */}
            <div className="w-full md:w-64 space-y-2 bg-white p-4 rounded-xl border border-slate-200">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-700">Payout Goal</span>
                <span className="font-bold text-emerald-600">${estimatedMonthlyEarnings.toFixed(0)} / $100</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${
                    percentToPayout >= 100 ? 'bg-emerald-500' : 'bg-blue-600'
                  }`}
                  style={{ width: `${Math.min(percentToPayout, 100)}%` }}
                />
              </div>
              <p className="text-[10px] text-slate-500 text-center">
                {percentToPayout >= 100 
                  ? '🎉 Hits minimum $100 monthly payout threshold!' 
                  : `Need ~${Math.ceil(((minimumThreshold - estimatedMonthlyEarnings) / estimatedRpm) * 1000).toLocaleString()} more views for $100 payout.`}
              </p>
            </div>
          </div>
        </section>

        {/* Informational Guidance on Minimum Payouts */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-slate-900">
            <FileText className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-lg">Google AdSense Minimum Payout Rules</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm text-slate-600">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
              <h4 className="font-semibold text-slate-900">1. Payment Threshold ($100 / ₹8,250)</h4>
              <p>Google AdSense does not issue payments until your finalized balance reaches at least <strong>$100 USD</strong> (or equivalent in your local currency).</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
              <h4 className="font-semibold text-slate-900">2. Impression Bidding Model (CPM)</h4>
              <p>AdSense pays primarily on a CPM (cost per 1,000 views) model. High-value niches like finance earn significantly higher rates per view.</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
              <h4 className="font-semibold text-slate-900">3. Monthly Payment Cycle</h4>
              <p>Earnings accumulate through the month and are finalized by the 3rd of the following month. Payments post between the 21st and 26th.</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
              <h4 className="font-semibold text-slate-900">4. Tax & Identity Verification Threshold ($10)</h4>
              <p>When earnings reach $10, Google prompts identity verification and mails a PIN code to confirm your address before issuing funds.</p>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4 mb-4 text-xs">
            <a href="/" className="text-slate-500 hover:text-blue-600 transition-colors">Home</a>
            <a href="/about" className="text-slate-500 hover:text-blue-600 transition-colors">About</a>
            <a href="/privacy" className="text-slate-500 hover:text-blue-600 transition-colors">Privacy Policy</a>
            <a href="/terms" className="text-slate-500 hover:text-blue-600 transition-colors">Terms of Service</a>
            <a href="/contact" className="text-slate-500 hover:text-blue-600 transition-colors">Contact</a>
          </div>
          <p className="text-center text-xs text-slate-500">
            © {new Date().getFullYear()} AdSense Auditor. All rights reserved. Made with ❤️ in Bangalore.
          </p>
        </div>
      </footer>
    </div>
  )
}