import Link from 'next/link'

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-navy/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-sky to-teal bg-clip-text text-transparent">
          DreamScape
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm text-slate-300 hover:text-white transition-colors">Features</a>
          <Link href="/privacy" className="text-sm text-slate-300 hover:text-white transition-colors">Privacy</Link>
          <Link href="/terms" className="text-sm text-slate-300 hover:text-white transition-colors">Terms</Link>
        </nav>
        <a
          href="#download"
          className="bg-sky hover:bg-sky-dim text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
        >
          Download Now
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy-light to-[#0c1445]" />
      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-sky/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-teal/8 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-sky/30 bg-sky/10 text-sky text-sm">
          AI-Powered Dream Interpretation
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
          Unlock the Meaning of{' '}
          <span className="bg-gradient-to-r from-sky to-teal bg-clip-text text-transparent">
            Your Dreams
          </span>
        </h1>
        <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
          AI-powered insights from 5 unique perspectives: Psychology, Science, Culture, Buddhism, Christianity
        </p>
        <div id="download" className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <StoreButton store="App Store" />
          <StoreButton store="Google Play" />
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy to-transparent" />
    </section>
  )
}

function StoreButton({ store }: { store: string }) {
  const isApple = store === 'App Store'
  return (
    <button className="relative group flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl px-6 py-3.5 transition-all w-56">
      <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
        {isApple ? (
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
        ) : (
          <path d="M3.18 23.67L14.39 12 3.18.33c-.34.31-.18.99-.18 1.1v21.14c0 .11-.16.79.18 1.1zm1.83.84L17.23 17l-3.02-2.77L5.01 24.51zm14.5-8.14l-3.57-2.04L12.5 12l3.44-2.33 3.57-2.04c1.1-.63 1.1-1.63 0-2.26L5.01-.49l9.93 10.26L18.5 12l-3.56 2.23-9.93 10.26 14.5-8.12zm-14.5-16L17.23 7l-3.02-2.77L5.01-.49z" />
        )}
      </svg>
      <div className="text-left">
        <div className="text-[10px] text-slate-400 uppercase tracking-wider">Get it on</div>
        <div className="text-white font-semibold text-sm">{store}</div>
      </div>
      <span className="absolute -top-2.5 -right-2 bg-teal text-navy text-[10px] font-bold px-2 py-0.5 rounded-full">
        Coming Soon
      </span>
    </button>
  )
}

function Features() {
  const features = [
    {
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: '5 Interpretation Lenses',
      description: 'See your dreams through Psychology, Science, Culture, Buddhism, and Christianity — all in one place.',
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
        </svg>
      ),
      title: 'Dream Journal',
      description: 'Track your dreams over time and discover recurring patterns, symbols, and emotional themes.',
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
        </svg>
      ),
      title: 'AI-Powered Insights',
      description: 'Get instant, detailed interpretations powered by advanced AI that understands the nuance of your dreams.',
    },
  ]

  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Why <span className="text-sky">DreamScape</span>?
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            More than a dream diary. A complete toolkit for understanding your subconscious.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="group bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 hover:border-sky/20 rounded-2xl p-8 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-sky/10 text-sky flex items-center justify-center mb-5 group-hover:bg-sky/20 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  const steps = [
    { number: '1', title: 'Record Your Dream', description: 'Write down your dream as soon as you wake up. Add moods and sleep quality.' },
    { number: '2', title: 'Choose Your Lenses', description: 'Select which perspectives you want: psychological, scientific, cultural, and more.' },
    { number: '3', title: 'Get Instant Interpretation', description: 'Receive detailed, personalized insights in seconds. Reflect and journal your thoughts.' },
  ]

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-transparent via-navy-light/50 to-transparent">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            How It <span className="text-teal">Works</span>
          </h2>
          <p className="text-slate-400">Three simple steps to understanding your dreams.</p>
        </div>
        <div className="space-y-8">
          {steps.map((step, i) => (
            <div key={i} className="flex items-start gap-6">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-sky to-teal flex items-center justify-center text-navy font-bold text-lg">
                {step.number}
              </div>
              <div className="pt-1">
                <h3 className="text-lg font-semibold text-white mb-1">{step.title}</h3>
                <p className="text-slate-400 text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Start Understanding Your Dreams{' '}
          <span className="text-sky">Today</span>
        </h2>
        <p className="text-slate-400 mb-10 max-w-xl mx-auto">
          Join thousands discovering the hidden meaning behind their dreams.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <StoreButton store="App Store" />
          <StoreButton store="Google Play" />
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-sm text-slate-500">
          &copy; 2026 DreamScape. All rights reserved.
        </div>
        <div className="flex items-center gap-6">
          <Link href="/privacy" className="text-sm text-slate-400 hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="text-sm text-slate-400 hover:text-white transition-colors">
            Terms of Service
          </Link>
          <a href="mailto:support@getdreamscape.app" className="text-sm text-slate-400 hover:text-white transition-colors">
            support@getdreamscape.app
          </a>
        </div>
      </div>
    </footer>
  )
}

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <CTA />
      <Footer />
    </main>
  )
}
