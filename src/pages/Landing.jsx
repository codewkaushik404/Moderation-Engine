import { useNavigate } from 'react-router-dom'
import Hero from '../components/landing/Hero'
import Features from '../components/landing/Features'
import HowItWorks from '../components/landing/HowItWorks'
import Pricing from '../components/landing/Pricing'
import Icon from '../components/common/Icon'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="bg-black text-slate-200 overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-black/80 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-[0.9rem] border border-white/30 flex items-center justify-center bg-white/5">
              <Icon name="shield" size={16} className="text-slate-50" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.22em] uppercase text-slate-100">GuardLayer</p>
              <p className="text-[10px] text-slate-500 tracking-[0.2em] uppercase">Moderation Engine</p>
            </div>
          </div>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-6 py-2 rounded-full border border-white/40 bg-white text-black text-xs font-semibold tracking-[0.18em] uppercase hover:bg-transparent hover:text-white transition-colors duration-200"
          >
            Launch workspace
          </button>
        </div>
      </nav>

      {/* Sections */}
      <div className="pt-16">
        <Hero />
        <Features />
        <HowItWorks />
        <Pricing />
      </div>

      {/* CTA Section */}
      <section className="py-20 border-t border-white/10 px-6 bg-[radial-gradient(circle_at_0_0,#ffffff12,transparent_55%),radial-gradient(circle_at_100%_100%,#ffffff08,transparent_55%)]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-50 mb-4 tracking-tight">
            Ready to bring order to your queues?
          </h2>
          <p className="text-base md:text-lg text-slate-400 mb-8 max-w-2xl mx-auto">
            Plug GuardLayer into your existing stack and move from reactive clean‑up to proactive, explainable control over
            every piece of content.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-8 py-3 rounded-full border border-white/40 bg-white text-black font-semibold text-sm tracking-[0.18em] uppercase flex items-center justify-center gap-2 hover:bg-transparent hover:text-white transition-colors duration-200"
            >
              Start a live sandbox
              <Icon name="chevron" size={18} />
            </button>
            <button className="px-8 py-3 rounded-full border border-white/15 text-slate-200 font-medium text-sm tracking-[0.16em] uppercase hover:border-white/40 hover:bg-white/5 transition-colors duration-200">
              Talk to our team
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-[0.9rem] border border-white/30 flex items-center justify-center bg-white/5">
                  <Icon name="shield" size={16} className="text-slate-50" />
                </div>
                <span className="font-semibold tracking-[0.18em] uppercase text-xs text-slate-100">
                  GuardLayer
                </span>
              </div>
              <p className="text-sm text-slate-500">
                Enterprise-grade content moderation for teams that need a full decision trail, not just red flags.
              </p>
            </div>

            {/* Product */}
            <div>
              <p className="font-semibold text-slate-100 mb-4 tracking-[0.16em] uppercase text-[11px]">Product</p>
              <ul className="space-y-2 text-sm text-slate-500">
                <li>
                  <a href="#features" className="hover:text-slate-100 transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-slate-100 transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-100 transition-colors">
                    API Docs
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-100 transition-colors">
                    Security
                  </a>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <p className="font-semibold text-slate-100 mb-4 tracking-[0.16em] uppercase text-[11px]">Company</p>
              <ul className="space-y-2 text-sm text-slate-500">
                <li>
                  <a href="#" className="hover:text-slate-100 transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-100 transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-100 transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-100 transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <p className="font-semibold text-slate-100 mb-4 tracking-[0.16em] uppercase text-[11px]">Legal</p>
              <ul className="space-y-2 text-sm text-slate-500">
                <li>
                  <a href="#" className="hover:text-slate-100 transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-100 transition-colors">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-100 transition-colors">
                    Compliance
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-100 transition-colors">
                    Cookies
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-600">© 2024 GuardLayer. All rights reserved.</p>
            <div className="flex gap-6 text-slate-500 text-sm">
              <a href="#" className="hover:text-slate-100 transition-colors">
                Twitter
              </a>
              <a href="#" className="hover:text-slate-100 transition-colors">
                LinkedIn
              </a>
              <a href="#" className="hover:text-slate-100 transition-colors">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
