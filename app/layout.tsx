import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DreamScape - Unlock the Meaning of Your Dreams',
  description: 'AI-powered dream interpretation from 5 unique perspectives: Psychology, Science, Culture, Buddhism, Christianity.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
