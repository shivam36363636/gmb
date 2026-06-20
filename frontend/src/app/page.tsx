import Link from 'next/link';
import { ArrowRight, MapPin, Star, Megaphone, BarChart2, MessageSquare, Users, Settings, CheckCircle2, Sparkles, ChevronRight, Building2 } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white antialiased">
      
      {/* Navbar */}
      <header className="fixed top-0 inset-x-0 h-16 flex items-center bg-white/80 backdrop-blur-xl border-b border-gray-100 z-50">
        <div className="flex items-center justify-between w-full max-w-6xl mx-auto px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
              <MapPin className="text-white w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-[15px] tracking-tight text-gray-900">Business Profile Pro</span>
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-[13px] font-medium text-gray-500">
            <Link href="#features" className="hover:text-gray-900 transition-colors">Features</Link>
            <Link href="#how-it-works" className="hover:text-gray-900 transition-colors">How it works</Link>
            <Link href="#pricing" className="hover:text-gray-900 transition-colors">Pricing</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="hidden md:inline-flex text-[13px] font-semibold text-gray-600 hover:text-gray-900 transition-colors px-3 py-2">
              Sign in
            </Link>
            <Link href="/register" className="inline-flex h-9 items-center justify-center rounded-lg bg-blue-600 px-5 text-[13px] font-semibold text-white hover:bg-blue-700 transition-all shadow-sm">
              Get started free
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 pt-16">
        
        {/* Hero */}
        <section className="relative w-full overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-50/60 rounded-full blur-[120px] -z-10" />

          <div className="max-w-3xl mx-auto px-6 pt-12 pb-20 md:pt-16 md:pb-28 text-center">
            <div className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50/60 px-3 py-1 text-[12px] font-semibold text-blue-600 mb-6">
              <Sparkles className="w-3 h-3 mr-1.5" />
              AI-powered Google Business Profile management
            </div>
            
            <h1 className="text-[40px] md:text-[52px] font-extrabold tracking-tight text-gray-900 leading-[1.1] mb-5">
              Manage all your business locations from one place
            </h1>
            
            <p className="text-[16px] md:text-[18px] text-gray-500 leading-relaxed mb-8 max-w-xl mx-auto">
              Respond to reviews with AI, publish posts, track analytics, and manage messages across all your Google Business Profiles — in a single dashboard.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
              <Link href="/register" className="group inline-flex h-11 items-center justify-center rounded-lg bg-blue-600 px-6 text-[14px] font-semibold text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-600/25">
                Start free trial
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link href="#demo" className="inline-flex h-11 items-center justify-center rounded-lg border border-gray-200 bg-white px-6 text-[14px] font-semibold text-gray-700 hover:bg-gray-50 transition-all shadow-sm">
                Book a demo
              </Link>
            </div>
            <p className="text-[12px] text-gray-400 font-medium">No credit card required · 14-day free trial</p>
          </div>

          {/* Dashboard Preview */}
          <div className="max-w-5xl mx-auto px-6 pb-20">
            <div className="relative rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-gray-200/60 overflow-hidden">
              {/* Fake Browser Bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-100">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="bg-white rounded-md border border-gray-200 px-4 py-1 text-[11px] text-gray-400 font-medium w-64 text-center">
                    app.businessprofilepro.com/dashboard
                  </div>
                </div>
              </div>
              {/* Mock Dashboard */}
              <div className="flex h-[340px] md:h-[420px]">
                {/* Sidebar */}
                <div className="hidden md:flex flex-col w-52 border-r border-gray-100 bg-white py-4 px-3 shrink-0">
                  <div className="flex items-center gap-2 px-2 mb-5">
                    <div className="w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center">
                      <MapPin className="text-white w-3 h-3" />
                    </div>
                    <span className="text-[12px] font-bold text-gray-900">Business Profile Pro</span>
                  </div>
                  {[
                    { icon: Building2, name: 'Dashboard', active: true },
                    { icon: MapPin, name: 'Locations', active: false },
                    { icon: Star, name: 'Reviews', active: false },
                    { icon: Megaphone, name: 'Posts', active: false },
                    { icon: BarChart2, name: 'Analytics', active: false },
                    { icon: MessageSquare, name: 'Messages', active: false },
                    { icon: Users, name: 'Team', active: false },
                    { icon: Settings, name: 'Settings', active: false },
                  ].map((item) => (
                    <div key={item.name} className={`flex items-center gap-2.5 px-2.5 py-2 rounded-md text-[12px] font-medium mb-0.5 ${item.active ? 'bg-blue-50 text-blue-700' : 'text-gray-500'}`}>
                      <item.icon className={`w-3.5 h-3.5 ${item.active ? 'text-blue-600' : 'text-gray-400'}`} />
                      {item.name}
                    </div>
                  ))}
                </div>
                {/* Content */}
                <div className="flex-1 bg-gray-50/50 p-5 md:p-6 space-y-4 overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="h-3 w-24 bg-gray-200 rounded mb-1.5" />
                      <div className="h-2 w-40 bg-gray-100 rounded" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { label: 'Total Reviews', value: '1,284', color: 'text-blue-600' },
                      { label: 'Avg Rating', value: '4.7 ★', color: 'text-amber-500' },
                      { label: 'Locations', value: '12', color: 'text-indigo-600' },
                      { label: 'AI Replies', value: '847', color: 'text-emerald-600' },
                    ].map((stat) => (
                      <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-3">
                        <p className="text-[10px] text-gray-400 font-medium mb-0.5">{stat.label}</p>
                        <p className={`text-[16px] font-bold ${stat.color}`}>{stat.value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="bg-white rounded-xl border border-gray-100 p-4 flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <div className="h-2.5 w-20 bg-gray-200 rounded" />
                      <div className="h-2 w-14 bg-gray-100 rounded" />
                    </div>
                    <div className="flex items-end gap-2 h-20">
                      {[35, 45, 30, 60, 50, 75, 65, 80, 55, 70, 85, 90].map((h, i) => (
                        <div key={i} className="flex-1 bg-blue-100 rounded-t transition-all hover:bg-blue-200" style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-20 md:py-28 bg-white flex justify-center">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-[12px] font-bold tracking-widest text-blue-600 uppercase mb-3">Features</p>
              <h2 className="text-[28px] md:text-[36px] font-extrabold text-gray-900 tracking-tight mb-4">Everything to manage your Google Business Profiles</h2>
              <p className="text-[15px] text-gray-500 leading-relaxed">One platform to handle all the things that matter for local search visibility.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  icon: MapPin,
                  title: 'Multi-Location Management',
                  desc: 'Add and manage all your Google Business Profiles from a centralized dashboard. Update hours, services, and photos in bulk.',
                  color: 'bg-blue-50 text-blue-600',
                },
                {
                  icon: Star,
                  title: 'AI Review Replies',
                  desc: 'Let AI draft contextual, professional replies for every review — positive or negative. Approve with one click or let it auto-post.',
                  color: 'bg-amber-50 text-amber-600',
                },
                {
                  icon: Megaphone,
                  title: 'Post Generator',
                  desc: 'Create Google Business posts for offers, events, and updates. AI writes the content, picks hashtags, and suggests CTAs.',
                  color: 'bg-indigo-50 text-indigo-600',
                },
                {
                  icon: BarChart2,
                  title: 'Analytics & Insights',
                  desc: 'Track profile views, search queries, direction requests, and call clicks. See which locations perform best and why.',
                  color: 'bg-emerald-50 text-emerald-600',
                },
                {
                  icon: MessageSquare,
                  title: 'Unified Inbox',
                  desc: 'All customer messages from every location in one inbox. Reply instantly with AI suggestions or manually.',
                  color: 'bg-violet-50 text-violet-600',
                },
                {
                  icon: Users,
                  title: 'Team Collaboration',
                  desc: 'Invite team members with role-based access. Assign locations, manage permissions, and track activity.',
                  color: 'bg-rose-50 text-rose-600',
                },
              ].map((feature) => (
                <div key={feature.title} className="group p-6 rounded-2xl border border-gray-100 bg-white hover:border-gray-200 hover:shadow-lg hover:shadow-gray-100/50 transition-all duration-300 cursor-default">
                  <div className={`w-10 h-10 rounded-xl ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-[15px] font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-[13px] text-gray-500 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section id="how-it-works" className="py-20 md:py-28 bg-slate-50 flex justify-center">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16">
              <p className="text-[12px] font-bold tracking-widest text-blue-600 uppercase mb-3">How it works</p>
              <h2 className="text-[28px] md:text-[36px] font-extrabold text-gray-900 tracking-tight mb-4">Up and running in 3 minutes</h2>
              <p className="text-[15px] text-gray-500">Connect your Google account and let our AI take over the heavy lifting.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: '01',
                  title: 'Connect your Google account',
                  desc: 'Securely link your Google Business Profile via OAuth. We instantly pull in all your locations, reviews, and data.',
                },
                {
                  step: '02',
                  title: 'Let AI manage your profiles',
                  desc: 'Our AI drafts review replies, generates posts, and surfaces insights. You approve or let it run on autopilot.',
                },
                {
                  step: '03',
                  title: 'Grow your local presence',
                  desc: 'Watch your ratings improve, response times drop, and local visibility increase — all from one dashboard.',
                },
              ].map((item) => (
                <div key={item.step} className="relative">
                  <div className="text-[48px] font-black text-blue-100 leading-none mb-3">{item.step}</div>
                  <h3 className="text-[15px] font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-[13px] text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-20 md:py-28 bg-white flex justify-center">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-16">
              <p className="text-[12px] font-bold tracking-widest text-blue-600 uppercase mb-3">Pricing</p>
              <h2 className="text-[28px] md:text-[36px] font-extrabold text-gray-900 tracking-tight mb-4">Simple, transparent pricing</h2>
              <p className="text-[15px] text-gray-500">No hidden fees. Start with a free trial, upgrade when you&apos;re ready.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
              {[
                {
                  name: 'Starter',
                  price: '₹999',
                  period: '/month',
                  desc: 'Perfect for small businesses with a single location.',
                  features: ['1 location', 'AI review replies', 'Post generator', 'Basic analytics', 'Email support'],
                  cta: 'Start free trial',
                  popular: false,
                },
                {
                  name: 'Pro',
                  price: '₹2,499',
                  period: '/month',
                  desc: 'For agencies and businesses with multiple locations.',
                  features: ['Up to 10 locations', 'AI autopilot mode', 'Unified inbox', 'Advanced analytics', 'Team members (5)', 'Priority support'],
                  cta: 'Start free trial',
                  popular: true,
                },
                {
                  name: 'Agency',
                  price: '₹4,999',
                  period: '/month',
                  desc: 'For agencies managing 50+ client locations.',
                  features: ['Unlimited locations', 'White-label reports', 'API access', 'Dedicated account manager', 'Unlimited team', 'Custom integrations'],
                  cta: 'Contact sales',
                  popular: false,
                },
              ].map((plan) => (
                <div key={plan.name} className={`relative rounded-2xl p-6 transition-all ${plan.popular ? 'border-2 border-blue-600 bg-white shadow-xl shadow-blue-100/50 scale-[1.02]' : 'border border-gray-200 bg-white hover:shadow-lg hover:shadow-gray-100/50'}`}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[11px] font-bold px-3 py-1 rounded-full">Most popular</div>
                  )}
                  <h3 className="text-[14px] font-bold text-gray-900 mb-1">{plan.name}</h3>
                  <div className="flex items-baseline gap-0.5 mb-2">
                    <span className="text-[32px] font-extrabold text-gray-900">{plan.price}</span>
                    <span className="text-[13px] text-gray-400 font-medium">{plan.period}</span>
                  </div>
                  <p className="text-[12px] text-gray-500 mb-5">{plan.desc}</p>
                  <Link href="/register" className={`flex items-center justify-center w-full h-10 rounded-lg text-[13px] font-semibold transition-all mb-5 ${plan.popular ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm' : 'border border-gray-200 text-gray-700 hover:bg-gray-50'}`}>
                    {plan.cta}
                  </Link>
                  <ul className="space-y-2.5">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center text-[12px] text-gray-600 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 mr-2 shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gray-900 flex justify-center relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-blue-600/20 rounded-full blur-[120px]" />
          <div className="max-w-2xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-[28px] md:text-[36px] font-extrabold text-white tracking-tight mb-4">
              Ready to take control of your local presence?
            </h2>
            <p className="text-[15px] text-gray-400 mb-8 leading-relaxed">
              Join hundreds of businesses and agencies who use Business Profile Pro to manage their Google Business Profiles, respond to reviews, and grow their local visibility.
            </p>
            <Link href="/register" className="group inline-flex h-11 items-center justify-center rounded-lg bg-white px-7 text-[14px] font-bold text-gray-900 hover:bg-gray-100 transition-all shadow-lg">
              Get started for free
              <ChevronRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="w-full bg-gray-900 border-t border-gray-800 py-12 flex justify-center text-gray-500">
        <div className="max-w-6xl mx-auto px-6 w-full">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center">
                  <MapPin className="text-white w-3 h-3" />
                </div>
                <span className="font-bold text-[14px] tracking-tight text-white">Business Profile Pro</span>
              </Link>
              <p className="text-[12px] leading-relaxed">All-in-one Google Business Profile management for Indian businesses & agencies.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold text-[12px] mb-3 uppercase tracking-wider">Product</h4>
              <ul className="space-y-2 text-[12px]">
                <li><Link href="#" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Changelog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-[12px] mb-3 uppercase tracking-wider">Resources</h4>
              <ul className="space-y-2 text-[12px]">
                <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Help Center</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">API Docs</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-[12px] mb-3 uppercase tracking-wider">Legal</h4>
              <ul className="space-y-2 text-[12px]">
                <li><Link href="#" className="hover:text-white transition-colors">Privacy</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-6 border-t border-gray-800 text-[11px] text-gray-600 text-center">
            © 2026 Business Profile Pro. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
