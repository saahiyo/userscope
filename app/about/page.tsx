import type { Metadata } from 'next';
import Link from 'next/link';
import { HeaderNav } from '@/components/HeaderNav';
import { LandingFooter } from '@/components/LandingFooter';
import { PLATFORM_COUNT, SCAN_RULE_COUNT } from '@/lib/osint/platformDirectory';
import {
  ArrowRight,
  Github,
  ShieldCheck,
  Zap,
  Eye,
  FileDown,
  HelpCircle,
} from 'lucide-react';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://userscope.space';

export const metadata: Metadata = {
  title: 'About UserScope — Free OSINT Username Search at userscope.space',
  description: `UserScope (userscope.space) is a free, open-source OSINT username search tool covering ${PLATFORM_COUNT} public platforms. Not Microsoft Graph userScope — live streaming footprint checks with zero sign-up.`,
  keywords: [
    'UserScope',
    'userscope.space',
    'about UserScope',
    'what is UserScope',
    'OSINT username search',
    'userscope vs microsoft graph',
  ],
  alternates: {
    canonical: `${siteUrl}/about`,
  },
  openGraph: {
    title: 'About UserScope — Free OSINT Username Search',
    description: `Learn what UserScope is: a free browser-based username search across ${PLATFORM_COUNT} platforms at userscope.space.`,
    url: `${siteUrl}/about`,
    siteName: 'UserScope',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'About UserScope',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About UserScope — Free OSINT Username Search',
    description: `UserScope at userscope.space checks usernames across ${PLATFORM_COUNT} public platforms. Free, open source, no sign-up.`,
    images: ['/og.png'],
  },
};

const faqs = [
  {
    q: 'What is UserScope?',
    a: `UserScope is a free, open-source OSINT username search application hosted at userscope.space. It checks whether a public username exists across ${PLATFORM_COUNT} listed platforms and streams results to your browser in real time.`,
  },
  {
    q: 'Is UserScope related to Microsoft Graph userScope?',
    a: 'No. Microsoft Graph defines a separate API resource named userScope for authorization scoping. UserScope (this product) is an independent MIT-licensed username reconnaissance tool and is not affiliated with Microsoft.',
  },
  {
    q: 'Is UserScope the same as academic papers titled UserScope?',
    a: 'No. Some research papers reuse the name “UserScope.” This site — userscope.space — is a practical OSINT username checker with a live web UI, not those academic projects.',
  },
  {
    q: 'Who built UserScope?',
    a: 'UserScope is open source on GitHub (saahiyo/userscope). Anyone can review the code, self-host it, or contribute platform rules under the MIT license.',
  },
];

export default function AboutPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${siteUrl}/about#webpage`,
        url: `${siteUrl}/about`,
        name: 'About UserScope',
        description: `About UserScope — free OSINT username search at userscope.space across ${PLATFORM_COUNT} platforms.`,
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'About', item: `${siteUrl}/about` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-apple-bg text-apple-label antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeaderNav totalPlatforms={PLATFORM_COUNT} />

      <main className="relative z-10 flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
        <header className="space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-apple-label-tertiary">
            About the product
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-apple-label">
            UserScope
          </h1>
          <p className="text-sm sm:text-base text-apple-label-secondary leading-relaxed max-w-2xl">
            UserScope is the free OSINT username search at{' '}
            <strong className="text-apple-label font-semibold">userscope.space</strong>. Enter one
            handle and check public profile presence across {PLATFORM_COUNT} platforms — streamed live,
            no account required.
          </p>
        </header>

        <section className="apple-card rounded-[20px] border border-apple-border p-5 sm:p-6 space-y-3">
          <h2 className="text-lg font-bold tracking-tight">What UserScope is</h2>
          <p className="text-xs sm:text-sm text-apple-label-secondary leading-relaxed">
            UserScope is a browser-based username reconnaissance tool for security researchers,
            developers, and anyone auditing their own digital footprint. Searches are processed on
            UserScope&apos;s server against public endpoints ({SCAN_RULE_COUNT} scan rules), then
            streamed to your browser with Server-Sent Events (SSE).
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {[
              { icon: Zap, label: 'Live SSE streaming results' },
              { icon: Eye, label: 'Public endpoints only — no logins' },
              { icon: FileDown, label: 'JSON & CSV export' },
              { icon: ShieldCheck, label: 'MIT open source' },
            ].map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 text-xs text-apple-label-secondary"
              >
                <Icon className="w-4 h-4 text-apple-blue shrink-0" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold tracking-tight">What UserScope is not</h2>
          <div className="apple-card rounded-[18px] border border-apple-border p-5 space-y-3 text-xs sm:text-sm text-apple-label-secondary leading-relaxed">
            <p>
              <strong className="text-apple-label">Not Microsoft Graph.</strong> Microsoft Graph
              documents an API type called <code className="font-mono text-[11px]">userScope</code>{' '}
              for permission scopes. That API is unrelated to this product.
            </p>
            <p>
              <strong className="text-apple-label">Not an academic paper.</strong> Research projects
              titled “UserScope” exist in literature. This site is the live tool at userscope.space.
            </p>
            <p>
              <strong className="text-apple-label">Not a background-check service.</strong> UserScope
              only checks public profile URLs. Matching handles do not prove identity; always verify
              results manually and use the tool ethically.
            </p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-apple-teal" />
            About UserScope — FAQ
          </h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="apple-card rounded-[16px] border border-apple-border p-4 sm:p-5 space-y-1.5"
              >
                <h3 className="text-sm font-semibold text-apple-label">{faq.q}</h3>
                <p className="text-xs text-apple-label-secondary leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-apple-blue text-white text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            <span>Try a username search</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <a
            href="https://github.com/saahiyo/userscope"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-apple-well border border-apple-border text-xs font-semibold text-apple-label hover:bg-apple-chip transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>View source on GitHub</span>
          </a>
          <Link
            href="/guides/userscope-vs-sherlock-whatsmyname"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-apple-well border border-apple-border text-xs font-semibold text-apple-label hover:bg-apple-chip transition-colors"
          >
            <span>UserScope vs Sherlock</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </section>
      </main>

      <LandingFooter platformCount={PLATFORM_COUNT} />
    </div>
  );
}
