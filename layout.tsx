import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'WillCutAI - AI-Powered Animation Platform',
  description: 'Create professional 2D and 3D animations with AI. Export to After Effects, DaVinci Resolve, and more.',
  keywords: 'animation, AI, 2D, 3D, After Effects, DaVinci Resolve, video editing',
  authors: [{ name: 'WillCutAI Team' }],
  openGraph: {
    title: 'WillCutAI - AI-Powered Animation Platform',
    description: 'Create professional 2D and 3D animations with AI',
    url: 'https://willcut.ai',
    siteName: 'WillCutAI',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'WillCutAI - AI-Powered Animation Platform',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WillCutAI - AI-Powered Animation Platform',
    description: 'Create professional 2D and 3D animations with AI',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-background text-white antialiased`}>
        <Providers>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#1a1a1a',
                color: '#ffffff',
                border: '1px solid #00ffff',
              },
            }}
          />
        </Providers>
      </body>
    </html>
  )
}
