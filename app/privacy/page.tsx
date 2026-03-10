import Link from 'next/link'

export const metadata = {
  title: 'Privacy Policy - DreamScape',
}

export default function Privacy() {
  return (
    <main className="min-h-screen bg-navy">
      <header className="border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-sky to-teal bg-clip-text text-transparent">
            DreamScape
          </Link>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-slate-500 text-sm mb-10">Last updated: March 10, 2026</p>

        <div className="prose prose-invert prose-slate max-w-none space-y-6 text-slate-300 text-sm leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">1. Information We Collect</h2>
            <p>DreamScape collects dream journal entries, mood data, and sleep quality information that you voluntarily provide. We also collect basic usage analytics to improve the app experience.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">2. How We Use Your Information</h2>
            <p>Your dream data is processed by AI services to generate interpretations. We do not sell your personal data to third parties. Dream entries are stored locally on your device and are not shared without your consent.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">3. Data Storage</h2>
            <p>Dream journal entries are stored locally on your device. When you request an interpretation, dream text is sent to our secure cloud functions for AI processing and is not permanently stored on our servers.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">4. Third-Party Services</h2>
            <p>We use Firebase (Google) for cloud functions and OpenAI for dream interpretation. These services have their own privacy policies. We recommend reviewing their policies for more information.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">5. Your Rights</h2>
            <p>You can delete your dream journal data at any time through the app. Since data is stored locally, uninstalling the app removes all stored dreams.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">6. Contact Us</h2>
            <p>If you have questions about this privacy policy, please contact us at{' '}
              <a href="mailto:support@getdreamscape.app" className="text-sky hover:underline">support@getdreamscape.app</a>.
            </p>
          </section>
        </div>
      </div>

      <footer className="border-t border-white/5 py-8 px-6">
        <div className="max-w-4xl mx-auto text-center text-sm text-slate-500">
          &copy; 2026 DreamScape. All rights reserved.
        </div>
      </footer>
    </main>
  )
}
