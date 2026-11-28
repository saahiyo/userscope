export interface PlatformSeoEnrichment {
  title: string;
  description: string;
  h1: string;
  intro: string;
  whyItMatters: string[];
  extraFaqs: Array<{ q: string; a: string }>;
}

/**
 * Extra SEO copy for high-priority platform pages.
 * Keys are platformDirectory slugs.
 */
export const PLATFORM_SEO_ENRICHMENT: Record<string, PlatformSeoEnrichment> = {
  github: {
    title: 'GitHub Username Lookup (OSINT) — Free Profile Check',
    description:
      'Free GitHub username lookup and OSINT profile check with UserScope. Verify if a GitHub handle exists, open the public profile, then scan the same username across 650+ platforms.',
    h1: 'GitHub Username Lookup (OSINT)',
    intro:
      'Use UserScope for a free GitHub username lookup: confirm whether a handle exists on github.com, inspect the public profile pattern, then pivot the same alias across developer and social platforms in one scan.',
    whyItMatters: [
      'Developers reuse GitHub handles on npm, PyPI, Discord, and X — one lookup often unlocks a wider footprint.',
      'Brand and open-source maintainers can check if their preferred GitHub username is still available before launching.',
      'Public repo activity and bios are high-signal OSINT pivots once a GitHub hit is confirmed.',
    ],
    extraFaqs: [
      {
        q: 'Can I do a GitHub username OSINT search without installing Sherlock?',
        a: 'Yes. UserScope checks GitHub’s public profile endpoint in the browser with zero install, then can continue across the full platform directory in the same session.',
      },
      {
        q: 'Does a GitHub username lookup show private repositories?',
        a: 'No. UserScope only verifies public profile presence. Private repos and authenticated data are never accessed.',
      },
    ],
  },
  discord: {
    title: 'Discord Username Lookup (OSINT) — Free Handle Check',
    description:
      'Free Discord username lookup for OSINT and brand checks. Verify public Discord handle presence with UserScope, then search the same username across social and gaming platforms.',
    h1: 'Discord Username Lookup (OSINT)',
    intro:
      'Looking for a Discord username lookup? UserScope checks public Discord handle endpoints used for availability/presence signals, then lets you correlate the same alias on Reddit, Steam, Twitch, and more.',
    whyItMatters: [
      'Gamers and communities often reuse Discord names on Steam, Twitch, and Reddit.',
      'Brand teams can spot impersonation handles before they spread in Discord-adjacent ecosystems.',
      'A Discord hit is a useful pivot into gaming and creator platforms during ethical OSINT.',
    ],
    extraFaqs: [
      {
        q: 'How does a Discord username lookup work on UserScope?',
        a: 'UserScope queries Discord’s public username availability/presence endpoints from its server and streams the result to your browser. It does not join servers or read private messages.',
      },
      {
        q: 'Can UserScope see Discord DMs or private servers?',
        a: 'No. Checks are limited to public, unauthenticated endpoints. Private content is out of scope.',
      },
    ],
  },
  reddit: {
    title: 'Reddit Username Search Tool — Free OSINT Profile Lookup',
    description:
      'Free Reddit username search tool with UserScope. Check if a Reddit user exists, open the public profile URL pattern, and scan the same handle across 650+ platforms.',
    h1: 'Reddit Username Search Tool (OSINT)',
    intro:
      'UserScope works as a Reddit username search tool for public profiles: confirm the account on reddit.com, then expand the investigation to developer, social, and gaming networks that share the same handle.',
    whyItMatters: [
      'Reddit usernames often match older forum, gaming, or GitHub aliases.',
      'Public post history (visited manually) can corroborate other profile hits.',
      'Availability checks help creators claim consistent branding before a launch.',
    ],
    extraFaqs: [
      {
        q: 'Is this a Reddit username search tool that works without login?',
        a: 'Yes. UserScope checks public Reddit profile endpoints without requiring a Reddit account or storing your search history in the app.',
      },
      {
        q: 'Does UserScope scrape Reddit posts?',
        a: 'The scan verifies profile presence. Opening and reading posts is left to you in the browser after a hit is confirmed.',
      },
    ],
  },
  instagram: {
    title: 'Instagram Username Lookup — Free OSINT Handle Check',
    description:
      'Free Instagram username lookup with UserScope. Check public Instagram handle presence for OSINT or availability audits, then search the same username across other social platforms.',
    h1: 'Instagram Username Lookup (OSINT)',
    intro:
      'Run an Instagram username lookup with UserScope to see whether a public handle resolves, then reuse that alias in a multi-platform scan covering X, TikTok-adjacent creator sites, Linktree, and more.',
    whyItMatters: [
      'Creators often mirror Instagram handles on Linktree, TikTok-related pages, and X.',
      'Brand protection teams can monitor lookalike handles across the social stack.',
      'A confirmed Instagram profile is a strong pivot for avatar and bio correlation.',
    ],
    extraFaqs: [
      {
        q: 'Can I check Instagram username availability without an Instagram account?',
        a: 'UserScope checks public profile endpoints without logging into Instagram. Results reflect what an unauthenticated public request can see.',
      },
      {
        q: 'Will the Instagram account owner know I searched?',
        a: 'UserScope uses unauthenticated public checks and does not notify account owners. Always follow platform terms and applicable law.',
      },
    ],
  },
  x: {
    title: 'X (Twitter) Username Lookup — Free OSINT Profile Check',
    description:
      'Free X (Twitter) username lookup with UserScope. Verify public handle presence on x.com for OSINT or brand checks, then scan the same username across 650+ platforms.',
    h1: 'X (Twitter) Username Lookup (OSINT)',
    intro:
      'Use UserScope for an X (Twitter) username lookup: confirm whether the public profile exists on x.com, then correlate the handle across GitHub, Reddit, Discord, and other listed platforms in one streaming scan.',
    whyItMatters: [
      'X handles are frequently reused on GitHub bios, Linktree pages, and creator profiles.',
      'Availability audits help secure a consistent brand before launch.',
      'Public profile metadata (when visible) supports ethical cross-platform correlation.',
    ],
    extraFaqs: [
      {
        q: 'Does UserScope support Twitter and X username search?',
        a: 'Yes. The platform is listed as X with the x.com profile pattern. UserScope checks the public profile endpoint for handle presence.',
      },
      {
        q: 'Can I find someone’s social media starting from an X username?',
        a: 'Start with the X lookup, then run a full UserScope scan on the same handle and manually verify matching avatars, bios, and links.',
      },
    ],
  },
};

export function getPlatformSeoEnrichment(slug: string): PlatformSeoEnrichment | undefined {
  return PLATFORM_SEO_ENRICHMENT[slug];
}
