import './globals.css'

export const viewport = { width: 'device-width', initialScale: 1 }

export const metadata = {
  title: 'YouTube Title Generator — Free Viral Title Ideas for Any Niche',
  description: 'Generate click-worthy YouTube titles instantly. 8 proven formats: curiosity gap, how-to, listicles, story, fear, shorts hooks, versus, and challenge. Free, no signup.',
  keywords: 'youtube title generator, viral youtube titles, youtube seo titles, click-worthy titles, youtube hooks, free youtube tools',
  openGraph: {
    title: 'YouTube Title Generator — Free Viral Title Ideas',
    description: 'Generate 40+ click-worthy YouTube title ideas instantly. 8 proven formats. Free, no signup required.',
    type: 'website',
    url: 'https://yt-title-gen.vercel.app',
  },
  twitter: {
    card: 'summary',
    title: 'YouTube Title Generator — Free & Instant',
    description: 'Generate 40+ viral YouTube title ideas for any niche. 8 proven title formats. Free tool, no signup.',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
