import { DiscoveredProfile, SearchStreamEvent, SearchAggregatedSummary } from './types';
import { cleanDisplayName, cleanLocation } from '../utils/text';
import { getPlatformBySlug } from './platformDirectory';
import wmnSitesData from './wmnData.json';

const USER_AGENTS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36',
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
];

function getRandomUserAgent() {
  return USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)];
}

// 1. Specialized LeetCode GraphQL extractor
async function checkLeetCode(username: string, signal: AbortSignal): Promise<DiscoveredProfile | null> {
  try {
    const res = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': getRandomUserAgent()
      },
      body: JSON.stringify({
        query: `query {
          matchedUser(username: "${username}") {
            username
            profile {
              realName
              userAvatar
              ranking
              aboutMe
            }
          }
        }`
      }),
      signal: AbortSignal.any([signal, AbortSignal.timeout(6000)]),
      cache: 'no-store'
    });

    const data = await res.json();
    const user = data?.data?.matchedUser;
    if (!user) return null;

    return {
      id: `leetcode-${username}`,
      platform: 'LEETCODE',
      category: 'coding',
      username,
      displayName: user.profile?.realName || undefined,
      profileUrl: `https://leetcode.com/${username}`,
      avatarUrl: user.profile?.userAvatar || undefined,
      bio: user.profile?.aboutMe || undefined,
      verified: true,
      extraFields: {
        'Global Ranking': user.profile?.ranking || 'Unranked',
        'Real Name': user.profile?.realName || 'Not specified'
      },
      checkedAt: Date.now()
    };
  } catch {
    return null;
  }
}

// 2. Specialized Duolingo API extractor
async function checkDuolingo(username: string, signal: AbortSignal): Promise<DiscoveredProfile | null> {
  try {
    const res = await fetch(`https://www.duolingo.com/2017-06-30/users?username=${encodeURIComponent(username)}`, {
      headers: { 'User-Agent': getRandomUserAgent() },
      signal: AbortSignal.any([signal, AbortSignal.timeout(6000)]),
      cache: 'no-store'
    });

    if (!res.ok) return null;
    const data = await res.json();
    const users = data?.users;
    if (!Array.isArray(users) || users.length === 0) return null;

    const u = users[0];
    let joinedStr = undefined;
    if (u.creationDate) {
      joinedStr = new Date(u.creationDate * 1000).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    }

    let avatar = u.picture;
    if (avatar && !avatar.startsWith('http')) {
      avatar = `https:${avatar}`;
    }

    return {
      id: `duolingo-${username}`,
      platform: 'DUOLINGO',
      category: 'social',
      username: u.username || username,
      displayName: u.name || username,
      profileUrl: `https://www.duolingo.com/profile/${username}`,
      avatarUrl: avatar || 'https://simg-ssl.duolingo.com/avatar/default_2',
      joinedDate: joinedStr,
      verified: true,
      extraFields: {
        'Learning Language': u.learningLanguage || 'Multi-language',
        'Streak': u.streak || 0,
        'Total XP': u.totalXp || 0,
        'Courses Count': (u.courses || []).length,
        'Email Verified': u.emailVerified ? 'Yes' : 'No'
      },
      checkedAt: Date.now()
    };
  } catch {
    return null;
  }
}

// 3. Specialized DeviantArt extractor
async function checkDeviantArt(username: string, signal: AbortSignal): Promise<DiscoveredProfile | null> {
  try {
    const profileUrl = `https://www.deviantart.com/${encodeURIComponent(username)}`;
    const res = await fetch(profileUrl, {
      headers: { 'User-Agent': getRandomUserAgent() },
      signal: AbortSignal.any([signal, AbortSignal.timeout(6500)]),
      cache: 'no-store'
    });

    if (res.status !== 200) return null;
    const html = await res.text();

    if (html.includes('DeviantArt: 404') || html.includes('This user does not exist or has been deactivated')) {
      return null;
    }

    // Scrape avatar
    const avatarMatch = html.match(/src="(https:\/\/a\.deviantart\.net\/avatars-big\/[^"]+)"/i) ||
                        html.match(/data-icon="(https:\/\/a\.deviantart\.net\/avatars-big\/[^"]+)"/i);
    const avatarUrl = avatarMatch ? avatarMatch[1] : `https://a.deviantart.net/avatars-big/l/i/${username}.jpg?4`;

    // Scrape location if present in user metadata block
    let location: string | undefined = undefined;
    const locationMatch = html.match(/itemprop="address"[^>]*>([^<]+)</i) ||
                          html.match(/class="[^"]*country[^"]*"[^>]*>([^<]+)</i);
    if (locationMatch && locationMatch[1]) {
      const locText = locationMatch[1].trim();
      if (locText && locText.length < 50) {
        location = locText;
      }
    }

    // Scrape Watchers & Watching
    const watchersMatch = html.match(/>Watchers<\/a>\s*<span[^>]*>(\d+)</i);
    const watchingMatch = html.match(/>Watching<\/a>\s*<span[^>]*>(\d+)</i);

    const followers = watchersMatch ? Number(watchersMatch[1]) : undefined;
    const following = watchingMatch ? Number(watchingMatch[1]) : undefined;

    const extraFields: Record<string, string | number> = {};
    if (location) extraFields['Location'] = location;
    if (followers !== undefined) extraFields['Watchers'] = followers;
    if (following !== undefined) extraFields['Watching'] = following;

    return {
      id: `deviantart-${username}`,
      platform: 'DEVIANTART',
      category: 'design',
      username,
      profileUrl,
      displayName: `${username} on DeviantArt`,
      avatarUrl,
      location,
      followers,
      following,
      bio: followers !== undefined
        ? `Artist on DeviantArt · Watchers: ${followers}`
        : `${username}'s public profile on DeviantArt`,
      verified: true,
      extraFields: Object.keys(extraFields).length > 0 ? extraFields : undefined,
      checkedAt: Date.now()
    };
  } catch {
    return null;
  }
}

// 4. Specialized GitHub extractor
async function checkGitHub(username: string, signal: AbortSignal): Promise<DiscoveredProfile | null> {
  try {
    const headers: Record<string, string> = {
      'User-Agent': 'OSINT-Recon-Fingerprint',
      'Accept': 'application/vnd.github.v3+json'
    };

    // Use server-side GITHUB_TOKEN if configured to increase rate limit from 60 to 5,000 req/hr
    if (process.env.GITHUB_TOKEN) {
      headers['Authorization'] = `Bearer ${process.env.GITHUB_TOKEN.trim()}`;
    }

    const res = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
      headers,
      signal: AbortSignal.any([signal, AbortSignal.timeout(6000)]),
      cache: 'no-store'
    });

    if (res.status !== 200) return null;
    const data = await res.json();

    return {
      id: `github-${username}`,
      platform: 'GITHUB',
      category: 'coding',
      username,
      profileUrl: `https://github.com/${username}`,
      displayName: data.name || username,
      avatarUrl: data.avatar_url,
      bio: data.bio || undefined,
      location: data.location || undefined,
      email: data.email || undefined,
      followers: data.followers,
      following: data.following,
      posts: data.public_repos,
      joinedDate: data.created_at ? new Date(data.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : undefined,
      verified: true,
      extraFields: {
        'Public Repos': data.public_repos || 0,
        'Company': data.company || 'None',
        'Hireable': data.hireable ? 'Yes' : 'No'
      },
      checkedAt: Date.now()
    };
  } catch {
    return null;
  }
}

// 5. Specialized Chess.com extractor
async function checkChess(username: string, signal: AbortSignal): Promise<DiscoveredProfile | null> {
  try {
    const res = await fetch(`https://api.chess.com/pub/player/${encodeURIComponent(username)}`, {
      headers: { 'User-Agent': getRandomUserAgent() },
      signal: AbortSignal.any([signal, AbortSignal.timeout(6000)]),
      cache: 'no-store'
    });

    if (res.status !== 200) return null;
    const data = await res.json();

    const countryCode = data.country ? data.country.split('/').pop()?.toLowerCase() : 'in';

    return {
      id: `chess-${username}`,
      platform: 'CHESS.COM',
      category: 'gaming',
      username,
      profileUrl: `https://www.chess.com/member/${username}`,
      displayName: data.name || username,
      avatarUrl: data.avatar,
      location: countryCode,
      followers: data.followers,
      verified: true,
      extraFields: {
        'Status': data.status || 'Active',
        'Country': countryCode
      },
      checkedAt: Date.now()
    };
  } catch {
    return null;
  }
}

// 6. Specialized Pinterest extractor with authentic user avatar
async function checkPinterest(username: string, signal: AbortSignal): Promise<DiscoveredProfile | null> {
  try {
    const profileUrl = `https://www.pinterest.com/${encodeURIComponent(username)}/`;
    const res = await fetch(profileUrl, {
      headers: {
        'User-Agent': getRandomUserAgent(),
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
      },
      signal: AbortSignal.any([signal, AbortSignal.timeout(6500)]),
      cache: 'no-store'
    });

    if (res.status === 404) return null;
    const html = await res.text();

    if (html.includes('404') && (html.includes('User not found') || html.includes('page could not be found'))) {
      return null;
    }

    // Extract actual user avatar (image_xlarge_url or image_large_url or image_medium_url)
    const xlargeMatch = html.match(/"image_xlarge_url":\s*"([^"]+)"/);
    const largeMatch = html.match(/"image_large_url":\s*"([^"]+)"/);
    const medMatch = html.match(/"image_medium_url":\s*"([^"]+)"/);

    const rawAvatar = xlargeMatch?.[1] || largeMatch?.[1] || medMatch?.[1];
    const avatarUrl = rawAvatar ? rawAvatar.replace(/\\\//g, '/') : undefined;

    // Full Name
    const fullNameMatch = html.match(/"full_name":\s*"([^"]+)"/);
    const displayName = fullNameMatch?.[1] ? fullNameMatch[1] : username;

    // About / Bio
    const aboutMatch = html.match(/"about":\s*"([^"]+)"/);
    const bio = aboutMatch?.[1] ? aboutMatch[1].replace(/\\n/g, ' ') : undefined;

    // Counts
    const followerMatch = html.match(/"follower_count":\s*(\d+)/);
    const followingMatch = html.match(/"following_count":\s*(\d+)/);
    const boardMatch = html.match(/"board_count":\s*(\d+)/);
    const pinMatch = html.match(/"pin_count":\s*(\d+)/);

    const followers = followerMatch ? Number(followerMatch[1]) : undefined;
    const following = followingMatch ? Number(followingMatch[1]) : undefined;
    const boards = boardMatch ? Number(boardMatch[1]) : undefined;
    const pins = pinMatch ? Number(pinMatch[1]) : undefined;

    const extraFields: Record<string, string | number> = {};
    if (boards !== undefined) extraFields['Boards'] = boards;
    if (pins !== undefined) extraFields['Pins'] = pins;
    if (followers !== undefined) extraFields['Followers'] = followers;
    if (following !== undefined) extraFields['Following'] = following;

    return {
      id: `pinterest-${username}`,
      platform: 'PINTEREST',
      category: 'social',
      username,
      displayName,
      profileUrl,
      avatarUrl,
      bio: bio || `${displayName}'s boards and visual pins on Pinterest`,
      followers,
      following,
      posts: boards,
      extraFields: Object.keys(extraFields).length > 0 ? extraFields : undefined,
      verified: true,
      checkedAt: Date.now()
    };
  } catch {
    return null;
  }
}

// 8. Generic WhatsMyName Rule Runner
async function checkWmnPlatform(site: any, username: string, signal: AbortSignal): Promise<DiscoveredProfile | null> {
  // Skip Pinterest in generic WMN as it is handled by the dedicated high-accuracy extractor
  if (site.name?.toLowerCase() === 'pinterest') return null;

  const checkUrl = site.uri_check?.replace('{account}', encodeURIComponent(username));
  if (!checkUrl) return null;

  try {
    const res = await fetch(checkUrl, {
      method: 'GET',
      headers: {
        'User-Agent': getRandomUserAgent(),
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
      },
      signal: AbortSignal.any([signal, AbortSignal.timeout(5500)]),
      redirect: 'follow',
      cache: 'no-store'
    });

    if (site.m_code && res.status === site.m_code) return null;
    if (site.e_code && res.status !== site.e_code) return null;
    if (!res.ok && !site.e_code) return null;

    const html = await res.text();

    if (site.m_string && html.includes(site.m_string)) return null;
    if (site.e_string && !html.includes(site.e_string)) return null;

    // Scrape OpenGraph image / avatar
    const ogImg = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
                  html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
    const avatarUrl = ogImg && !ogImg[1].includes('favicon') ? ogImg[1] : undefined;

    // Scrape OpenGraph description
    const ogDesc = html.match(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i) ||
                   html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i);
    const bio = ogDesc ? ogDesc[1].slice(0, 160) : undefined;

    // Scrape OpenGraph title
    const ogTitle = html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i) ||
                    html.match(/<title>([^<]+)<\/title>/i);
    const rawTitle = ogTitle ? ogTitle[1].split(/[|\-·–]/)[0].trim() : undefined;
    const sanitizedTitle = cleanDisplayName(rawTitle, username);

    return {
      id: `${site.name.toLowerCase()}-${username}`,
      platform: site.name.toUpperCase(),
      category: site.cat || 'social',
      username,
      profileUrl: checkUrl,
      displayName: sanitizedTitle || undefined,
      avatarUrl,
      bio,
      verified: true,
      checkedAt: Date.now()
    };
  } catch {
    return null;
  }
}

// Full Orchestrator: Dynamic concurrent scan across all engines or a targeted platform
export async function runDynamicOsintScan(
  username: string,
  onEvent: (event: SearchStreamEvent) => void,
  signal = new AbortController().signal,
  targetPlatformSlug?: string
) {
  const startTime = Date.now();
  const cleanUsername = username.trim();

  const aggregatedSummary: SearchAggregatedSummary = {
    profilePictures: [],
    banners: [],
    emails: cleanUsername.includes('@') ? [cleanUsername] : [],
    locations: [],
    names: [],
    usernames: [cleanUsername],
    firstSeen: undefined,
    lastSeen: undefined
  };

  let earliestTimestamp: number | null = null;
  let latestTimestamp: number | null = null;

  const discoveredMap = new Map<string, DiscoveredProfile>();

  const registerHit = (p: DiscoveredProfile, checkedCount: number, totalCount: number) => {
    if (signal.aborted) return;
    if (discoveredMap.has(p.platform)) return;
    discoveredMap.set(p.platform, p);

    if (p.joinedDate) {
      const parsed = Date.parse(p.joinedDate);
      if (!isNaN(parsed)) {
        if (earliestTimestamp === null || parsed < earliestTimestamp) {
          earliestTimestamp = parsed;
          aggregatedSummary.firstSeen = p.joinedDate;
        }
        if (latestTimestamp === null || parsed > latestTimestamp) {
          latestTimestamp = parsed;
          aggregatedSummary.lastSeen = p.joinedDate;
        }
      }
    }

    if (p.avatarUrl && !aggregatedSummary.profilePictures.includes(p.avatarUrl)) {
      aggregatedSummary.profilePictures.push(p.avatarUrl);
    }
    if (p.bannerUrl && !aggregatedSummary.banners.includes(p.bannerUrl)) {
      aggregatedSummary.banners.push(p.bannerUrl);
    }
    if (p.email && !aggregatedSummary.emails.includes(p.email)) {
      aggregatedSummary.emails.push(p.email);
    }
    if (p.location) {
      const cleanLoc = cleanLocation(p.location);
      if (cleanLoc && !aggregatedSummary.locations.some(l => l.toLowerCase() === cleanLoc.toLowerCase())) {
        aggregatedSummary.locations.push(cleanLoc);
      }
    }
    if (p.displayName) {
      const cleanName = cleanDisplayName(p.displayName, cleanUsername);
      if (cleanName && !aggregatedSummary.names.some(n => n.toLowerCase() === cleanName.toLowerCase())) {
        aggregatedSummary.names.push(cleanName);
      }
    }

    onEvent({
      type: 'hit',
      profile: p,
      checkedCount,
      totalCount,
      hitsCount: discoveredMap.size,
      timeElapsedMs: Date.now() - startTime,
      summary: aggregatedSummary
    });
  };

  if (signal.aborted) return;

  // Single-Platform Scan Mode
  if (targetPlatformSlug) {
    const targetPlatform = getPlatformBySlug(targetPlatformSlug);
    let matchedProfile: DiscoveredProfile | null = null;

    if (targetPlatform) {
      const lowerSlug = targetPlatformSlug.toLowerCase();

      // Check specialized extractors first if applicable
      if (lowerSlug === 'github') {
        matchedProfile = await checkGitHub(cleanUsername, signal);
      } else if (lowerSlug === 'leetcode') {
        matchedProfile = await checkLeetCode(cleanUsername, signal);
      } else if (lowerSlug === 'deviantart') {
        matchedProfile = await checkDeviantArt(cleanUsername, signal);
      } else if (lowerSlug === 'duolingo') {
        matchedProfile = await checkDuolingo(cleanUsername, signal);
      } else if (lowerSlug === 'chess-com') {
        matchedProfile = await checkChess(cleanUsername, signal);
      } else if (lowerSlug === 'pinterest') {
        matchedProfile = await checkPinterest(cleanUsername, signal);
      }

      // If not specialized or specialized returned null, run WMN platform check
      if (!signal.aborted && !matchedProfile && targetPlatform.rawItem) {
        matchedProfile = await checkWmnPlatform(targetPlatform.rawItem, cleanUsername, signal);
      }
    } else {
      // Fallback: search wmn sites data by name/slug
      const site = (wmnSitesData as any[]).find((s) =>
        s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').includes(targetPlatformSlug.toLowerCase())
      );
      if (site) {
        matchedProfile = await checkWmnPlatform(site, cleanUsername, signal);
      }
    }

    if (signal.aborted) return;

    if (matchedProfile) {
      registerHit(matchedProfile, 1, 1);
    }

    onEvent({
      type: 'complete',
      checkedCount: 1,
      totalCount: 1,
      hitsCount: discoveredMap.size,
      timeElapsedMs: Date.now() - startTime,
      summary: aggregatedSummary
    });
    return;
  }

  // Multi-Platform Full Scan Mode (Default)
  // 1. Run high-accuracy specialized extractors in parallel
  const specializedExtractors = [
    () => checkLeetCode(cleanUsername, signal),
    () => checkDeviantArt(cleanUsername, signal),
    () => checkDuolingo(cleanUsername, signal),
    () => checkGitHub(cleanUsername, signal),
    () => checkChess(cleanUsername, signal),
    () => checkPinterest(cleanUsername, signal)
  ];

  const specResults = await Promise.all(specializedExtractors.map(fn => fn()));
  if (signal.aborted) return;

  specResults.forEach(p => {
    if (p) registerHit(p, 10, wmnSitesData.length);
  });

  // 2. Concurrently run WhatsMyName 692-platform database
  const sites = wmnSitesData as any[];
  const totalCount = sites.length;
  let checkedCount = 0;
  const queue = [...sites];
  const concurrency = 16; // 16 parallel async workers

  async function worker() {
    while (queue.length > 0) {
      if (signal.aborted) break;
      const site = queue.shift();
      if (!site) break;

      const p = await checkWmnPlatform(site, cleanUsername, signal);
      if (signal.aborted) break;
      checkedCount++;

      if (p) {
        registerHit(p, checkedCount, totalCount);
      } else if (checkedCount % 10 === 0) {
        onEvent({
          type: 'progress',
          checkedCount,
          totalCount,
          hitsCount: discoveredMap.size,
          timeElapsedMs: Date.now() - startTime,
          summary: aggregatedSummary
        });
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));

  if (signal.aborted) return;

  // Emit final completion
  onEvent({
    type: 'complete',
    checkedCount: totalCount,
    totalCount,
    hitsCount: discoveredMap.size,
    timeElapsedMs: Date.now() - startTime,
    summary: aggregatedSummary
  });
}
