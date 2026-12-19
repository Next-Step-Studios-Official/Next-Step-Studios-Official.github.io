/**
 * The roadmap. Statuses, not dates: a date would be a promise this practice
 * cannot keep, and the point of the page is to be trustworthy.
 */

export type RoadmapStatus = 'In development' | 'Prototype' | 'Draft' | 'Planned' | 'Live' | 'Not planned';

export type RoadmapItem = {
  title: string;
  status: RoadmapStatus;
  summary: string;
  points: string[];
  link?: { href: string; label: string };
};

export const ROADMAP_INTRO =
  'What is being built, what is planned, and what is already live. Nothing here has a date, because a date would be a guess dressed as a commitment.';

export const ROADMAP: RoadmapItem[] = [
  {
    title: 'Next Step Bot',
    status: 'In development',
    summary:
      'The private Discord bot for the community server. Most of its surface exists in source; the release checklist is the thing standing between that and a release.',
    points: [
      'Ticket lifecycle, application review, staff profiles and suggestions exist in source.',
      'Transcript generation is written but has not been verified end to end.',
      'The release-readiness checklist is mostly unticked, and the project page says which items are open.',
    ],
    link: { href: '/projects/next-step-bot', label: 'Project state and module register' },
  },
  {
    title: 'NOVA OS',
    status: 'In development',
    summary:
      'An independent x86-64 operating system built from scratch in Rust (no_std) and x86-64 assembly. It boots through UEFI and Limine, runs ring-3 services, a software compositor, windows, signed apps and a native Terminal, and is tested only in QEMU with OVMF.',
    points: [
      'The kernel owns its page tables, has a 4 KiB frame allocator, a locked bootstrap heap, capability handles, bounded IPC and a preemptive single-core scheduler with ring-3 processes.',
      'A trusted ring-3 storage service uses writable FAT32 in QEMU; a software compositor runs up to four windows, and six native utilities launch in the neutral pre-desktop session. ABI 0x0410 defines 48 calls.',
      'Partial: network UDP/TCP checks time out, and setup, installer, update and recovery paths are not verified end to end. Native NovaFS is not the live filesystem yet.',
      'Not built yet: a desktop shell, GPU acceleration, a general driver model, third-party app compatibility and physical-hardware validation. No public ISO, installer or release exists.',
    ],
    link: { href: '/projects/nova-os', label: 'The operating system project' },
  },
  {
    title: 'Everworks',
    status: 'In development',
    summary:
      'An original 2D, interface-driven incremental management and simulation game, built in Godot 4.7.2 with GDScript. A free testing build for Windows, Linux, macOS and Android is published on itch.io; the finished game is planned to be paid.',
    points: [
      'The 7 December 2026 testing build covers facilities and production, the single currency, the Market, upgrades, research, recipes, achievements and statistics.',
      'It is very early and nothing is signed, so Windows and macOS warn before they run it. The project page has every step past the warning for all four platforms.',
      'The build does not save: debug exports are session-only. Random events, challenges, offline progression and audio are still to come.',
      'Steam and Epic Games are intended later. itch.io is the only place to download it for now.',
    ],
    link: { href: '/projects/everworks', label: 'The game project' },
  },
  {
    title: 'Bot status feed',
    status: 'In development',
    summary:
      'The status page is built, but the bot\u2019s JSON publisher is not running yet. Until it does, the page shows the copy built with the site and no live history.',
    points: [
      'The page has a layout ready for current state, response time and a 24-hour strip of five-minute checks.',
      'If the feed cannot be read, the page says so and falls back to the copy built with the site.',
      'The publisher needs a GitHub token; until it runs, no live history is presented rather than inventing one.',
    ],
    link: { href: '/status', label: 'The status page' },
  },
  {
    title: 'Public documentation',
    status: 'Draft',
    summary:
      'Eleven policy documents in two published scopes \u2014 seven for the Discord bot and four for this website \u2014 published in full on this site, downloadable as files, with the bot set mirrored to a public GitHub repository.',
    points: [
      'Bot set: privacy, terms, acceptable use, community guidelines, moderation, data retention and security, all drafts for review.',
      'Website set: privacy and security are current; terms and copyright remain drafts for review.',
      'Missing: legal review. That is why the draft documents are drafts rather than a 1.0.',
      'Every document is versioned, and the GitHub mirror makes each bot-document change visible.',
    ],
    link: { href: '/policies', label: 'Read the documents' },
  },
  {
    title: 'Studio tools',
    status: 'Planned',
    summary:
      'Small software tools of the kind this studio would use itself. The category is real; the products are not, and nothing is planned for the near future.',
    points: [
      'No tool has been started.',
      'The planned entries on the projects page are placeholders for the category, not for a specific product.',
      'There is no timeframe and no repository.',
    ],
    link: { href: '/projects', label: 'Projects' },
  },
  {
    title: 'Analytics and accounts',
    status: 'Planned',
    summary:
      'Planned eventually, but not anytime soon. No analytics, cookies, accounts or advertising exist today, and the website privacy notice must change before any of it ships.',
    points: [
      'No analytics, no cookies, no accounts, no advertising exist today.',
      'If that ever changes, the privacy notice changes first and the claim is removed before the feature ships.',
      'There is no timeframe; this is an intention, not scheduled work.',
    ],
    link: { href: '/policies/website/privacy', label: 'Website privacy notice' },
  },
  {
    title: 'This website',
    status: 'Live',
    summary:
      'A static site with no accounts and no analytics. Its one third-party request is the status page reading the bot\u2019s feed from GitHub. It is the stable address for the studio, its work and its documents.',
    points: [
      'Done: full-text search, command reference, document exports, devlog and policy tooling.',
      'Done: every document readable, printable, downloadable and mirrored to GitHub.',
      'Done: transparent marks, a permanent brand archive, a ZIP of every asset and a status page that falls back honestly when the feed is absent.',
      'Done: a light theme with a manual toggle; dark remains the default and the choice is stored in the browser only.',
      'Next: keep it current as the bot changes.',
    ],
    link: { href: '/changelog', label: 'What changed, and when' },
  },
];
