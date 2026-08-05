import { FileText, AlertCircle } from 'lucide-react'

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-slate-50 py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-600 rounded-xl text-white">
              <FileText className="w-5 h-5" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Terms of Service</h1>
          </div>
          
          <p className="text-sm text-slate-500 mb-6">Last Updated: August 2026</p>

          <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">1. Acceptance of Terms</h2>
              <p>
                By using AdSense Auditor ("the Tool"), you agree to these Terms of Service. 
                If you do not agree, please do not use our service.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">2. Description of Service</h2>
              <p>
                AdSense Auditor is a free, automated tool that analyzes websites for Google AdSense 
                readiness. We check for:
              </p>
              <ul className="list-disc pl-6 space-y-1 mt-1">
                <li>Privacy Policy and Terms of Service pages</li>
                <li>About Us and Contact pages</li>
                <li>Content quality and word count</li>
                <li>SEO metadata (title, description)</li>
                <li>Mobile responsiveness</li>
                <li>HTTPS security</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">3. User Responsibilities</h2>
              <p>By using this tool, you agree to:</p>
              <ul className="list-disc pl-6 space-y-1 mt-1">
                <li>Provide accurate and valid website URLs</li>
                <li>Not use the tool for malicious purposes</li>
                <li>Respect the intellectual property of others</li>
                <li>Use the tool only for its intended purpose</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">4. Disclaimer of Warranties</h2>
              <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-amber-900">Important Disclaimer</p>
                    <p className="text-amber-800 text-sm">
                      The Tool is provided "as is" without any warranties. The audit results are 
                      for <strong>informational purposes only</strong> and do not guarantee AdSense approval. 
                      Google's approval process is subjective and may consider factors beyond what 
                      our tool checks.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">5. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by law, we shall not be liable for any direct, indirect, 
                incidental, consequential, or punitive damages arising from your use of the Tool.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">6. Intellectual Property</h2>
              <p>
                The Tool, including its design, code, and content, is the intellectual property of 
                AdSense Auditor. You may not copy, modify, or distribute our code without permission.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">7. Third-Party Links</h2>
              <p>
                Our Tool may contain links to third-party websites (e.g., Google AdSense guidelines). 
                We are not responsible for the content or privacy practices of these sites.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">8. Termination</h2>
              <p>
                We reserve the right to terminate or suspend access to our service immediately, 
                without prior notice, for violations of these Terms.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">9. Changes to Terms</h2>
              <p>
                We may update these Terms periodically. Continued use of the Tool after changes 
                constitutes acceptance of the new Terms.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">10. Governing Law</h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of India, 
                and any disputes shall be subject to the exclusive jurisdiction of the courts in Bangalore, Karnataka.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">11. Contact Us</h2>
              <p>
                For questions about these Terms, contact us at: 
                <a href="mailto:support@truyon.com" className="text-blue-600 hover:underline ml-1">
                  support@truyon.com
                </a>
              </p>
            </section>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 text-center text-xs text-slate-500">
            <p>© {new Date().getFullYear()} AdSense Auditor. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  )
}