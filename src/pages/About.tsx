import { User, Code, Target, Rocket, Heart, Mail, Globe } from 'lucide-react'

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-600 rounded-xl text-white">
              <User className="w-5 h-5" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">About AdSense Auditor</h1>
          </div>

          <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
            <section className="bg-blue-50 rounded-xl p-6 border border-blue-100">
              <div className="flex items-start gap-3">
                <Rocket className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-lg font-semibold text-blue-900 mb-2">Our Mission</h2>
                  <p className="text-blue-800">
                    To help website owners understand and meet Google AdSense requirements, 
                    making the approval process transparent and achievable for everyone.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Code className="w-5 h-5 text-blue-600" />
                About the Creator
              </h2>
              <p>
                I'm Pramod, a full-stack developer based in Bangalore, India. With 2+ years of 
                experience in the MERN stack, I specialize in building SaaS MVPs, payment integrations, 
                and automation systems.
              </p>
              <p className="mt-2">
                I created AdSense Auditor as a free tool to help fellow developers and website owners 
                navigate the often confusing AdSense approval process. Having helped multiple clients 
                get approved, I realized many were getting rejected for simple, fixable issues.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-600" />
                What We Check
              </h2>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Essential Pages:</strong> Privacy Policy, Terms of Service, About Us, Contact</li>
                <li><strong>Content Quality:</strong> Word count, depth, and originality</li>
                <li><strong>SEO Metadata:</strong> Title tags, meta descriptions</li>
                <li><strong>Technical SEO:</strong> Mobile responsiveness, HTTPS</li>
                <li><strong>AdSense Compliance:</strong> Google's specific requirements</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Heart className="w-5 h-5 text-blue-600" />
                Why Free?
              </h2>
              <p>
                I believe good tools should be accessible to everyone. This tool is completely free 
                to use and will remain so. If you find it helpful, please share it with others who 
                might benefit from it.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Globe className="w-5 h-5 text-blue-600" />
                Tech Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-slate-100 rounded-full text-xs font-medium">React 18</span>
                <span className="px-3 py-1 bg-slate-100 rounded-full text-xs font-medium">TypeScript</span>
                <span className="px-3 py-1 bg-slate-100 rounded-full text-xs font-medium">Tailwind CSS</span>
                <span className="px-3 py-1 bg-slate-100 rounded-full text-xs font-medium">Vite</span>
                <span className="px-3 py-1 bg-slate-100 rounded-full text-xs font-medium">Vercel</span>
              </div>
            </section>

            <section className="bg-slate-50 rounded-xl p-6 border border-slate-200">
              <h2 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Mail className="w-5 h-5 text-blue-600" />
                Get in Touch
              </h2>
              <p className="mb-2">
                Have questions, suggestions, or feedback? I'd love to hear from you.
              </p>
              <div className="space-y-1">
                <p><strong>Email:</strong> <a href="mailto:support@truyon.com" className="text-blue-600 hover:underline">support@truyon.com</a></p>
                <p><strong>Location:</strong> Bangalore, Karnataka, India</p>
              </div>
            </section>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 text-center text-xs text-slate-500">
            <p>© {new Date().getFullYear()} AdSense Auditor. Made with ❤️ in Bangalore.</p>
          </div>
        </div>
      </div>
    </div>
  )
}