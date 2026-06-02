import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Clinical Compass - Medical Training Platform',
  description: 'Interactive medical education with AI-powered reasoning',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fa">
      <body>{children}</body>
    </html>
  )
}
