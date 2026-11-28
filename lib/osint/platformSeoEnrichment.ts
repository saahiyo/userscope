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
  tiktok: {
    title: 'TikTok Username Lookup — Free OSINT Handle Check',
    description:
      'Free TikTok username lookup with UserScope. Check public TikTok handle presence for OSINT or availability, then scan the same username across social and creator platforms.',
    h1: 'TikTok Username Lookup (OSINT)',
    intro:
      'Run a TikTok username lookup with UserScope to verify public handle presence, then pivot the same alias to Instagram, X, Discord, and other creator platforms in one scan.',
    whyItMatters: [
      'Creators often reuse TikTok handles on Instagram, Linktree, and YouTube-adjacent pages.',
      'Brand teams can spot impersonation usernames early across short-form social networks.',
      'A TikTok hit is a useful pivot for avatar and display-name correlation.',
    ],
    extraFaqs: [
      {
        q: 'Can I check a TikTok username without a TikTok account?',
        a: 'UserScope checks public profile endpoints without logging into TikTok. Results reflect what an unauthenticated public request can see.',
      },
      {
        q: 'Does a TikTok username lookup show private videos?',
        a: 'No. UserScope only verifies public profile presence. Private content is never accessed.',
      },
    ],
  },
  telegram: {
    title: 'Telegram Username Lookup — Free OSINT Handle Check',
    description:
      'Free Telegram username lookup with UserScope. Verify public Telegram handle or channel-style presence signals, then search the same username across 650+ platforms.',
    h1: 'Telegram Username Lookup (OSINT)',
    intro:
      'Use UserScope for a Telegram username lookup against public handle patterns, then correlate matches on Discord, Reddit, GitHub, and other listed platforms.',
    whyItMatters: [
      'Communities often reuse Telegram handles on Discord and Reddit.',
      'Public @handles are common pivots in OSINT and brand-protection workflows.',
      'Availability checks help secure a consistent messaging brand before launch.',
    ],
    extraFaqs: [
      {
        q: 'Can UserScope read Telegram chats or private groups?',
        a: 'No. Checks are limited to public, unauthenticated username/profile endpoints. Private chats and invite-only groups are out of scope.',
      },
      {
        q: 'Is Telegram username search useful for OSINT?',
        a: 'Yes for public handles. Confirm every hit manually and combine with other platforms before drawing conclusions.',
      },
    ],
  },
  steam: {
    title: 'Steam Username Lookup — Free Gaming OSINT Check',
    description:
      'Free Steam username / profile lookup with UserScope. Check public Steam community presence, then scan the same handle across gaming and social platforms.',
    h1: 'Steam Username Lookup (OSINT)',
    intro:
      'Looking up a Steam username? UserScope checks public Steam community profile patterns and lets you expand the same alias to Twitch, Discord, Reddit, and more.',
    whyItMatters: [
      'Gamers frequently reuse Steam names on Discord, Twitch, and Reddit.',
      'Public Steam profiles can corroborate gaming-identity clusters during ethical OSINT.',
      'Creators and clans can check handle availability before branding a community.',
    ],
    extraFaqs: [
      {
        q: 'Does Steam username lookup show private inventories?',
        a: 'No. UserScope only checks public profile presence. Private inventories and friends-only data are not accessed.',
      },
      {
        q: 'Can I search Steam and Discord together?',
        a: 'Yes. Run a full UserScope scan on the same handle, or open the individual Steam and Discord platform pages for focused checks.',
      },
    ],
  },
  twitch: {
    title: 'Twitch Username Lookup — Free OSINT Profile Check',
    description:
      'Free Twitch username lookup with UserScope. Verify public Twitch handle presence for OSINT or brand checks, then scan the same username across gaming platforms.',
    h1: 'Twitch Username Lookup (OSINT)',
    intro:
      'Use UserScope for a Twitch username lookup: confirm public channel/handle presence, then correlate with Steam, Discord, YouTube-adjacent creator pages, and social networks.',
    whyItMatters: [
      'Streamers often use the same handle on Twitch, Discord, and X.',
      'Brand protection includes monitoring lookalike Twitch names.',
      'A Twitch hit is a strong pivot into gaming and creator ecosystems.',
    ],
    extraFaqs: [
      {
        q: 'Is this a Twitch username availability checker?',
        a: 'UserScope reports whether a public Twitch profile pattern resolves. Always verify on Twitch before assuming a name is free to register.',
      },
      {
        q: 'Does UserScope access Twitch chat history?',
        a: 'No. Only public profile presence checks are performed.',
      },
    ],
  },
  'dev-to': {
    title: 'dev.to Username Lookup — Free Developer OSINT Check',
    description:
      'Free dev.to username lookup with UserScope. Check public DEV Community profile presence, then scan the same handle across GitHub, npm, and social platforms.',
    h1: 'dev.to Username Lookup (OSINT)',
    intro:
      'Run a dev.to username lookup with UserScope to verify a public DEV Community profile, then pivot to GitHub, npm, Hashnode-adjacent developer networks, and social handles.',
    whyItMatters: [
      'Developers often mirror blog handles on GitHub and X.',
      'Public articles and bios are useful corroboration after a profile hit.',
      'Availability checks help secure a consistent developer brand.',
    ],
    extraFaqs: [
      {
        q: 'Can I check a DEV Community username without logging in?',
        a: 'Yes. UserScope checks public profile endpoints without a DEV account.',
      },
      {
        q: 'Should I also check GitHub for the same handle?',
        a: 'Yes. Reused handles across GitHub and dev.to are common — run a full scan or open both platform pages.',
      },
    ],
  },
  npm: {
    title: 'npm Username Lookup — Free Package Author OSINT Check',
    description:
      'Free npm username lookup with UserScope. Verify public npm profile presence for package authors, then scan the same handle across GitHub, PyPI, and developer platforms.',
    h1: 'npm Username Lookup (OSINT)',
    intro:
      'Use UserScope for an npm username lookup against public registry profile patterns, then correlate with GitHub, PyPI, and social developer identities.',
    whyItMatters: [
      'Package authors often reuse npm names on GitHub and personal sites.',
      'Brand and security teams monitor typosquat-adjacent naming patterns ethically via public data.',
      'A confirmed npm profile is a strong developer-ecosystem pivot.',
    ],
    extraFaqs: [
      {
        q: 'Does npm username lookup show private packages?',
        a: 'No. UserScope only checks public profile presence on the npm registry.',
      },
      {
        q: 'Can I check npm and GitHub in one scan?',
        a: 'Yes. Enter the handle on the UserScope homepage to scan the full directory, including npm and GitHub.',
      },
    ],
  },
  pypi: {
    title: 'PyPI Username Lookup — Free Python Author OSINT Check',
    description:
      'Free PyPI username lookup with UserScope. Check public Python Package Index author/profile presence, then scan the same handle across GitHub and developer platforms.',
    h1: 'PyPI Username Lookup (OSINT)',
    intro:
      'Looking up a PyPI username? UserScope checks public profile patterns on the Python Package Index and helps you pivot the same alias to GitHub, npm, and social developer accounts.',
    whyItMatters: [
      'Python maintainers often reuse PyPI names on GitHub.',
      'Public author pages support ethical supply-chain and identity correlation.',
      'Availability audits help secure a consistent open-source brand.',
    ],
    extraFaqs: [
      {
        q: 'Is this a PyPI username availability checker?',
        a: 'UserScope verifies public profile presence. Confirm registration status on PyPI before assuming a name is free.',
      },
      {
        q: 'Does UserScope download packages during a PyPI lookup?',
        a: 'No. It only checks public profile/presence endpoints related to the username.',
      },
    ],
  },
};

export function getPlatformSeoEnrichment(slug: string): PlatformSeoEnrichment | undefined {
  return PLATFORM_SEO_ENRICHMENT[slug];
}
