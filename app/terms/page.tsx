import Link from 'next/link'

export const metadata = {
  title: 'Terms of Service - DreamScape',
}

export default function Terms() {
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
        <h1 className="text-3xl font-bold mb-2">Terms of Service</h1>
        <p className="text-slate-500 text-sm mb-10">Last updated: March 10, 2026</p>

        <div className="prose prose-invert prose-slate max-w-none space-y-6 text-slate-300 text-sm leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">1. Acceptance of Terms</h2>
            <p>By downloading and using DreamScape, you agree to these Terms of Service. If you do not agree to these terms, please do not use the app.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">2. Description of Service</h2>
            <p>DreamScape is a dream journaling and interpretation app that uses AI to provide insights from multiple cultural, scientific, and spiritual perspectives. Interpretations are for entertainment and personal reflection purposes only.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">3. Disclaimer</h2>
            <p>Dream interpretations provided by DreamScape are AI-generated and should not be considered professional psychological, medical, or spiritual advice. Always consult qualified professionals for health or mental health concerns.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">4. User Content</h2>
            <p>You retain ownership of all dream entries and reflections you create. By using the interpretation feature, you grant us permission to process your dream text through AI services for the purpose of generating interpretations.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">5. Limitation of Liability</h2>
            <p>DreamScape is provided &ldquo;as is&rdquo; without warranties of any kind. We are not liable for any decisions or actions taken based on dream interpretations provided by the app.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">6. Changes to Terms</h2>
            <p>We may update these terms from time to time. Continued use of the app after changes constitutes acceptance of the new terms.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">7. Contact</h2>
            <p>For questions about these terms, please contact us at{' '}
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
