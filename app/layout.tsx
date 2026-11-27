import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Analytics } from '@vercel/analytics/next';
import { PLATFORM_COUNT, SCAN_RULE_COUNT } from '@/lib/osint/platformDirectory';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://userscope.space';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `UserScope — Free Username Search Across ${PLATFORM_COUNT} Platforms`,
    template: '%s | UserScope',
  },
  description: `Instant username lookup across ${PLATFORM_COUNT} public platforms. Check handle availability, trace digital footprints, and stream real-time results. 100% free & no sign-up.`,
  keywords: [
    'UserScope',
    'userscope.space',
    'UserScope username search',
    'OSINT',
    'OSINT username search',
    'username search',
    'digital footprint checker',
    'reverse username search',
    'public profile lookup',
    'footprint reconnaissance',
    'sherlock alternative online',
    'whatsmyname alternative',
    'maigret alternative online',
    'find accounts by handle',
    'social media handle search',
    'passive OSINT reconnaissance',
  ],
  authors: [{ name: 'UserScope', url: siteUrl }],
  creator: 'UserScope',
  publisher: 'UserScope',
  category: 'technology',
  applicationName: 'UserScope',
  alternates: {
    canonical: siteUrl,
  },
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    title: `UserScope — Free Username Search Across ${PLATFORM_COUNT} Platforms`,
    description: `Instant username lookup across ${PLATFORM_COUNT} public platforms. Trace digital footprints and stream real-time results with zero login.`,
    url: siteUrl,
    siteName: 'UserScope',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: `UserScope username search across ${PLATFORM_COUNT} public platforms`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `UserScope — Free Username Search Across ${PLATFORM_COUNT} Platforms`,
    description: `Instant username lookup across ${PLATFORM_COUNT} public platforms. Trace digital footprints and stream real-time results with zero login.`,
    images: ['/og.png'],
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
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'UserScope',
      alternateName: ['userscope.space', 'User Scope'],
      url: siteUrl,
      logo: `${siteUrl}/icon-512x512.png`,
      description: `UserScope is a free, open-source OSINT username search tool at userscope.space. It checks public profiles across ${PLATFORM_COUNT} platforms with live streaming results.`,
      sameAs: [
        'https://github.com/saahiyo/userscope',
        'https://alternativeto.net/software/userscope/about/',
      ],
      foundingDate: '2026',
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'UserScope',
      alternateName: 'userscope.space',
      description: `UserScope — free username search across ${PLATFORM_COUNT} public platforms.`,
      publisher: { '@id': `${siteUrl}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${siteUrl}/?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'WebApplication',
      '@id': `${siteUrl}/#app`,
      name: 'UserScope',
      alternateName: 'userscope.space',
      url: siteUrl,
      applicationCategory: 'SecurityApplication',
      applicationSubCategory: 'OSINT & Digital Footprint Reconnaissance',
      operatingSystem: 'Any (Web Browser)',
      description: `UserScope is a browser-based username reconnaissance tool covering ${PLATFORM_COUNT} public platforms with server-side checks streamed to your browser.`,
      screenshot: `${siteUrl}/og.png`,
      softwareVersion: '0.1.0',
      license: 'https://opensource.org/licenses/MIT',
      featureList: [
        'Real-time SSE streaming reconnaissance',
        `${PLATFORM_COUNT} public platform listings and ${SCAN_RULE_COUNT} scan rules`,
        'Interactive identity relationship graph',
        'Chronological presence timeline',
        'One-click JSON & CSV forensic intelligence export',
        'Server-side public endpoint checks streamed to the browser',
      ],
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      author: { '@id': `${siteUrl}/#organization` },
      publisher: { '@id': `${siteUrl}/#organization` },
    },
  ],
};



export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="dark light" />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-47QQQHVRBK"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-47QQQHVRBK');
            gtag('config', 'GTM-TM2S2ZMS');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var stored = localStorage.getItem('userscope-theme') || localStorage.getItem('spectra-theme');
                var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (stored === 'light' || (!stored && !prefersDark)) {
                  document.documentElement.classList.remove('dark');
                } else {
                  document.documentElement.classList.add('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body
        className="min-h-screen bg-apple-bg text-apple-label antialiased selection:bg-apple-blue/20 selection:text-apple-blue"
        suppressHydrationWarning
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
