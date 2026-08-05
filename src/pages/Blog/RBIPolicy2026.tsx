import { Calendar, User, Tag, Clock, ArrowLeft, Share2, Mail, ExternalLink } from 'lucide-react'

export default function RBIPolicy2026() {
  const shareUrl = typeof window !== 'undefined' ? window.location.href : 'https://adsenseauditor.com/blog/rbi-policy-2026'
  const shareText = 'RBI MPC keeps repo rate unchanged at 5.25% - Full policy highlights'

  return (
    <div className="min-h-screen bg-slate-50 py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Back Button */}
        <a 
          href="/" 
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Tool
        </a>

        <article className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {/* Header Image Placeholder */}
          <div className="w-full h-48 md:h-64 bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="text-5xl font-bold mb-2">₹</div>
              <p className="text-lg font-medium">RBI Monetary Policy 2026</p>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8">
            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mb-4">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                June 5, 2026
              </span>
              <span className="flex items-center gap-1">
                <User className="w-3.5 h-3.5" />
                The Hindu Bureau
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                5 min read
              </span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">RBI Policy</span>
              <span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">Repo Rate</span>
              <span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">Monetary Policy</span>
              <span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">India Economy</span>
            </div>

            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-4 leading-tight">
              RBI MPC Keeps Repo Rate Unchanged at 5.25%: Full Policy Highlights
            </h1>

            {/* Subtitle */}
            <p className="text-base text-slate-600 mb-6 leading-relaxed">
              Reserve Bank Governor Sanjay Malhotra announced the Monetary Policy Committee decision on June 5, 2026, 
              maintaining a neutral stance amid global uncertainty and West Asia conflict.
            </p>

            {/* Main Content */}
            <div className="prose prose-slate max-w-none prose-headings:text-slate-900 prose-p:text-slate-700 prose-p:leading-relaxed prose-li:text-slate-700">
              
              <h2>Key Policy Decisions</h2>
              
              <h3>Repo Rate Unchanged at 5.25%</h3>
              <p>
                The Reserve Bank of India's six-member Monetary Policy Committee (MPC) voted unanimously to keep 
                the benchmark repo rate unchanged at <strong>5.25%</strong> for the fourth consecutive meeting. 
                The decision comes amid heightened global uncertainty triggered by the ongoing West Asia conflict 
                and volatile crude oil prices.
              </p>

              <h3>Neutral Stance Retained</h3>
              <p>
                The MPC decided to retain a <strong>'neutral' policy stance</strong>, allowing flexibility to respond 
                based on evolving economic conditions. Governor Malhotra noted that the Committee took into account 
                the uncertainty surrounding the duration and intensity of the ongoing geopolitical tensions.
              </p>

              <h2>Economic Forecasts</h2>

              <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 my-6">
                <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-blue-600" />
                  GDP Growth Projection (FY27)
                </h3>
                <p className="text-slate-700">
                  The RBI revised its real GDP growth projection downward to <strong>6.6%</strong> from the earlier 
                  estimate of <strong>6.9%</strong> for the current fiscal year. This revision reflects concerns 
                  about the global economic outlook and its impact on India's export-driven sectors.
                </p>
              </div>

              <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 my-6">
                <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-blue-600" />
                  CPI Inflation Projection (FY27)
                </h3>
                <p className="text-slate-700">
                  The central bank raised its CPI inflation projection to <strong>5.1%</strong> for FY27, up from 
                  the earlier estimate of <strong>4.6%</strong>. Governor Malhotra noted that the food outlook 
                  remains uncertain and the pass-through of higher fuel prices is now becoming visible.
                </p>
              </div>

              <h2>Measures to Boost Forex Inflow</h2>

              <p>
                Governor Malhotra announced several measures to attract foreign capital and bolster the country's 
                foreign exchange reserves, which currently stand at a healthy <strong>$682.3 billion</strong>.
              </p>

              <h3>Key Measures Announced:</h3>

              <ul>
                <li>
                  <strong>FPI Investment in G-Secs:</strong> Expanded the universe of 'specified securities' to 
                  include all new issuances of 15-, 30-, and 40-year tenor government securities under the 
                  Fully Accessible Route (FAR).
                </li>
                <li>
                  <strong>NRIs/OCIs Investment Limits:</strong> Raised the limits for investments by Non-Resident 
                  Indians (NRIs) and Overseas Citizens of India (OCIs) in equity instruments traded on the stock 
                  market without SEBI registration.
                </li>
                <li>
                  <strong>Concessional Forex Swap:</strong> A facility of concessional forex swap will be provided 
                  until September 30, 2026, to incentivize External Commercial Borrowings (ECBs) by PSUs.
                </li>
                <li>
                  <strong>FCNR(B) Deposits:</strong> The RBI will bear the full hedging cost for AD banks raising 
                  fresh 3-5 year FCNR(B) deposits until September 30, 2026.
                </li>
                <li>
                  <strong>Export Proceeds:</strong> The time for realization of export proceeds has been restored 
                  to nine months.
                </li>
              </ul>

              <h2>Market Reactions</h2>

              <h3>Rupee Appreciates 50 Paise</h3>
              <p>
                The Indian rupee appreciated <strong>50 paise</strong> to <strong>95.24</strong> against the U.S. 
                dollar following the RBI policy announcement. Forex traders said the liberalization of norms for 
                FPI investment in government securities boosted investor sentiments.
              </p>

              <h3>Stock Markets Climb</h3>
              <p>
                The 30-share BSE Sensex climbed <strong>269.93 points</strong> to 74,629.94 in early trade, while 
                the 50-share NSE Nifty went up by <strong>62.4 points</strong> to 23,478.95. Tech Mahindra, Bajaj 
                Finance, and Mahindra &amp; Mahindra were among the biggest gainers.
              </p>

              <h2>Expert Views</h2>

              <blockquote className="border-l-4 border-blue-600 pl-4 italic text-slate-600">
                <p>
                  "The RBI's decision to hold the repo rate at 5.25% reflects a clear recognition that today's 
                  inflation pressures are being driven primarily by global supply-side shocks rather than 
                  overheating domestic demand."
                </p>
                <footer className="text-sm not-italic font-medium text-slate-700 mt-2">
                  — Sarbvir Singh, Joint Group CEO, P.B. Fintech
                </footer>
              </blockquote>

              <blockquote className="border-l-4 border-blue-600 pl-4 italic text-slate-600">
                <p>
                  "RBI expectedly kept the rate and stance unchanged, while highlighting the amplified risks on 
                  the inflation front. On the positive side, the measures taken by the RBI to attract capital 
                  would help ease pressure on the INR."
                </p>
                <footer className="text-sm not-italic font-medium text-slate-700 mt-2">
                  — Upasna Bhardwaj, Chief Economist, Kotak Mahindra Bank
                </footer>
              </blockquote>

              <h2>What This Means for Your Website &amp; AdSense Strategy</h2>

              <p>
                The RBI's decision to maintain a stable monetary policy with a neutral stance signals a period of 
                economic stability. For website owners and content creators, this means:
              </p>

              <ul>
                <li>
                  <strong>Stable Borrowing Costs:</strong> Unchanged repo rates mean loan EMIs are likely to remain 
                  stable, potentially freeing up budget for business investments, including website development.
                </li>
                <li>
                  <strong>Investor Confidence:</strong> The measures to boost forex inflow could strengthen the 
                  rupee, which may improve the profitability of digital exports and services.
                </li>
                <li>
                  <strong>Opportunity for Content Creators:</strong> A stable economic environment often encourages 
                  businesses to invest more in digital marketing and advertising, which can lead to higher AdSense 
                  revenue for publishers.
                </li>
              </ul>

              <div className="bg-blue-50 rounded-xl p-6 border border-blue-200 my-6">
                <h3 className="text-sm font-semibold text-blue-900 mb-2">🔍 Is Your Website Ready to Monetize?</h3>
                <p className="text-blue-800 text-sm mb-4">
                  With economic conditions stabilizing, now is the perfect time to ensure your website is fully 
                  optimized for AdSense revenue. Use our free tool to audit your site's compliance.
                </p>
                <a 
                  href="/" 
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  Audit Your Site Now
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <h2>Conclusion</h2>

              <p>
                The RBI's decision to keep the repo rate unchanged at 5.25% reflects a cautious but strategic 
                approach to navigating global uncertainties. With GDP growth projected at 6.6% and inflation 
                expected to remain manageable, India's economic fundamentals remain resilient. The proactive 
                measures to attract foreign capital will further strengthen the country's foreign exchange 
                reserves, providing a buffer against external shocks.
              </p>

              <p>
                For digital entrepreneurs and website owners, this policy stability creates a favorable environment 
                to invest in improving site quality and maximizing AdSense revenue potential.
              </p>
            </div>

            {/* Share Section */}
            <div className="mt-8 pt-6 border-t border-slate-200">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <span className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <Share2 className="w-4 h-4" />
                  Share this article:
                </span>
                <div className="flex gap-3">
                  {/* X/Twitter */}
                  <a 
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                    aria-label="Share on X"
                  >
                    <svg className="w-4 h-4 text-slate-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>

                  {/* LinkedIn */}
                  <a 
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                    aria-label="Share on LinkedIn"
                  >
                    <svg className="w-4 h-4 text-slate-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>

                  {/* Email */}
                  <a 
                    href={`mailto:?subject=${encodeURIComponent(shareText)}&body=${encodeURIComponent('Read the full article here: ' + shareUrl)}`}
                    className="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                    aria-label="Share via Email"
                  >
                    <Mail className="w-4 h-4 text-slate-600" />
                  </a>
                </div>
              </div>
            </div>

            {/* Related Articles */}
            <div className="mt-8 pt-6 border-t border-slate-200">
              <h3 className="text-sm font-semibold text-slate-900 mb-4">Related Articles</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-blue-300 transition-colors">
                  <h4 className="font-semibold text-slate-900 text-sm mb-1">How to Get AdSense Approved in 2026</h4>
                  <p className="text-xs text-slate-500">A complete checklist for website approval</p>
                  <a href="/" className="text-xs text-blue-600 hover:underline mt-2 inline-block">Read More →</a>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-blue-300 transition-colors">
                  <h4 className="font-semibold text-slate-900 text-sm mb-1">AdSense vs. Other Ad Networks</h4>
                  <p className="text-xs text-slate-500">Which ad platform is right for your site?</p>
                  <a href="/" className="text-xs text-blue-600 hover:underline mt-2 inline-block">Read More →</a>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} AdSense Auditor. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}