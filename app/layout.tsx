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
    <html lang="fa" dir="rtl">
      <body style={{ fontFamily: 'system-ui, -apple-system, sans-serif', backgroundColor: '#f0f4f8', color: '#333' }}>
        <header style={{ background: 'linear-gradient(to right, #0066cc, #0052a3)', color: 'white', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
          <nav style={{ maxWidth: '80rem', margin: '0 auto', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.5rem' }}>🏥</span>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Clinical Compass</h1>
            </div>
            <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>پلتفرم آموزش پزشکی تعاملی</div>
          </nav>
        </header>
        <main style={{ maxWidth: '80rem', margin: '0 auto', padding: '2rem 1rem' }}>
          {children}
        </main>
        <footer style={{ background: '#1f2937', color: 'white', marginTop: '3rem', padding: '1.5rem' }}>
          <div style={{ maxWidth: '80rem', margin: '0 auto', textAlign: 'center', fontSize: '0.875rem', opacity: 0.75 }}>
            <p>© 2026 Clinical Compass | پایانِ عصرِ حفظ کردن — آغازِ عصرِ استدلالِ بالینی</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
