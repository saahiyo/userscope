'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';

const GUIDES = [
  {
    href: '/guides/userscope-vs-sherlock-whatsmyname',
    title: 'WhatsMyName & Sherlock alternative',
    blurb: 'Compare UserScope with Sherlock, WhatsMyName, and Maigret.',
  },
  {
    href: '/guides/check-username-availability-across-platforms',
    title: 'Check if a username is taken',
    blurb: 'How to check username availability across social media and 650+ sites.',
  },
  {
    href: '/guides/find-social-media-profiles-by-username',
    title: "Find someone's social media by username",
    blurb: 'Ethical OSINT steps to search public accounts and verify matches.',
  },
];

export const GuidesPromo: React.FC = () => {
  return (
    <section className="space-y-6 pt-8 sm:pt-14">
      <div className="text-center space-y-2 max-w-xl mx-auto">
        <span className="text-[11px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full bg-apple-well text-apple-label-secondary border border-apple-border">
          Guides
        </span>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-apple-label">
          Learn username OSINT with UserScope
        </h2>
        <p className="text-xs sm:text-sm text-apple-label-secondary leading-relaxed">
          Practical tutorials for availability checks, social footprint mapping, and tool comparisons.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 max-w-5xl mx-auto">
        {GUIDES.map((guide) => (
          <Link
            key={guide.href}
            href={guide.href}
            className="apple-card rounded-[18px] sm:rounded-[20px] p-5 border border-apple-border hover:border-apple-border-strong transition-all group flex flex-col gap-3"
          >
            <div className="w-9 h-9 rounded-[10px] bg-apple-blue/15 text-apple-blue flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
            <div className="space-y-1.5 flex-1">
              <h3 className="text-sm font-bold text-apple-label tracking-tight group-hover:text-apple-blue transition-colors">
                {guide.title}
              </h3>
              <p className="text-xs text-apple-label-secondary leading-relaxed">{guide.blurb}</p>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-apple-blue">
              Read guide
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </Link>
        ))}
      </div>

      <div className="text-center">
        <Link
          href="/guides"
          className="text-xs font-medium text-apple-label-secondary hover:text-apple-label transition-colors inline-flex items-center gap-1"
        >
          View all OSINT guides
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </section>
  );
};
