import { Shield, Mail, MapPin} from 'lucide-react'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-slate-50 py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-600 rounded-xl text-white">
              <Shield className="w-5 h-5" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Privacy Policy</h1>
          </div>
          
          <p className="text-sm text-slate-500 mb-6">Last Updated: August 2026</p>

          <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">1. Introduction</h2>
              <p>
                Welcome to AdSense Auditor ("we," "our," "us"). We are committed to protecting your privacy. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
                when you visit our website and use our AdSense readiness auditing tool.
              </p>
              <p className="mt-2">
                By using our tool, you agree to the collection and use of information in accordance with this policy.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">2. Information We Collect</h2>
              <h3 className="font-semibold text-slate-800 mt-3">2.1 Information You Provide</h3>
              <ul className="list-disc pl-6 space-y-1 mt-1">
                <li><strong>Website URLs:</strong> The URLs you enter for auditing</li>
                <li><strong>Contact Information:</strong> If you reach out via email or contact form</li>
              </ul>

              <h3 className="font-semibold text-slate-800 mt-3">2.2 Automatically Collected Information</h3>
              <ul className="list-disc pl-6 space-y-1 mt-1">
                <li><strong>Usage Data:</strong> How you interact with our tool</li>
                <li><strong>Device Information:</strong> Browser type, operating system, device type</li>
                <li><strong>IP Address:</strong> For analytics and security purposes</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">3. How We Use Your Information</h2>
              <ul className="list-disc pl-6 space-y-1">
                <li>To provide and maintain our auditing service</li>
                <li>To improve and optimize our tool based on usage patterns</li>
                <li>To respond to your inquiries and support requests</li>
                <li>To comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">4. Cookies and Tracking</h2>
              <p>
                We use cookies and similar tracking technologies to enhance your experience. 
                You can set your browser to refuse all cookies or to indicate when a cookie is being sent.
              </p>
              <p className="mt-2">
                <strong>Google Advertising Cookie:</strong> As required by Google AdSense, we may use third-party 
                vendors, including Google, who use cookies to serve ads based on a user's prior visits to our website. 
                You can opt out of personalized advertising by visiting 
                <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline ml-1">
                  Google Ad Settings
                </a>.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">5. Third-Party Services</h2>
              <p>We may use third-party services that collect, monitor, and analyze data:</p>
              <ul className="list-disc pl-6 space-y-1 mt-1">
                <li><strong>Vercel:</strong> For hosting and deployment</li>
                <li><strong>Google Analytics:</strong> For understanding user behavior</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">6. Data Security</h2>
              <p>
                We implement appropriate security measures to protect your data. However, no method of 
                transmission over the internet is 100% secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">7. Your Data Protection Rights</h2>
              <p>Under Indian law (DPDP Act) and international regulations like GDPR, you have rights including:</p>
              <ul className="list-disc pl-6 space-y-1 mt-1">
                <li><strong>Right to Access:</strong> Request a copy of your data</li>
                <li><strong>Right to Rectification:</strong> Correct inaccurate data</li>
                <li><strong>Right to Erasure:</strong> Request deletion of your data</li>
                <li><strong>Right to Withdraw Consent:</strong> Withdraw consent for data processing</li>
              </ul>
              <p className="mt-2">
                To exercise these rights, contact us at <strong>support@truyon.com</strong>.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">8. Grievance Redressal</h2>
              <p>
                In compliance with the Digital Personal Data Protection Act, 2023, we have appointed a 
                Grievance Redressal Officer:
              </p>
              <div className="mt-2 p-4 bg-slate-50 rounded-lg border border-slate-200">
                <p><strong>Name:</strong> Pramod Kumar</p>
                <p><strong>Email:</strong> <a href="mailto:grievance@adsenseauditor.com" className="text-blue-600 hover:underline">grievance@adsenseauditor.com</a></p>
                <p><strong>Response Time:</strong> 48 hours</p>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">9. Changes to This Privacy Policy</h2>
              <p>
                We may update this policy periodically. We will notify you of any changes by posting the 
                new policy on this page with an updated date.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">10. Contact Us</h2>
              <div className="space-y-2">
                <p><Mail className="inline w-4 h-4 mr-2 text-blue-600" /> Email: <a href="mailto:support@truyon.com" className="text-blue-600 hover:underline">support@truyon.com</a></p>
                <p><MapPin className="inline w-4 h-4 mr-2 text-blue-600" /> Address: Bangalore, Karnataka, India</p>
              </div>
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