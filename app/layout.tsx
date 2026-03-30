import type { Metadata, Viewport } from 'next'
import { Inter, Fira_Code } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

const firaCode = Fira_Code({ 
  subsets: ["latin"],
  variable: '--font-fira-code'
});

export const metadata: Metadata = {
  title: 'Sriharshan Reddy | Full Stack Developer & AI Enthusiast',
  description: 'Personal portfolio of Sriharshan Reddy - Full Stack Developer, AI Enthusiast, and Computer Science student. Explore my projects, skills, and achievements.',
  keywords: ['Full Stack Developer', 'AI', 'React', 'Node.js', 'Python', 'Portfolio', 'Computer Science'],
  authors: [{ name: 'Sriharshan Reddy' }],
  creator: 'Sriharshan Reddy',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Sriharshan Reddy | Full Stack Developer & AI Enthusiast',
    description: 'Personal portfolio of Sriharshan Reddy - Full Stack Developer, AI Enthusiast, and Computer Science student.',
    siteName: 'Sriharshan Reddy Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sriharshan Reddy | Full Stack Developer & AI Enthusiast',
    description: 'Personal portfolio of Sriharshan Reddy - Full Stack Developer, AI Enthusiast, and Computer Science student.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0f' },
  ],
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${firaCode.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
