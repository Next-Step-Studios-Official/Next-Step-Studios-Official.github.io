/**
 * The staff guides, as the bot stores them.
 *
 * Source: bot/core/config/staff_guides.py, which holds the same text that
 * /staff-guides shows in Discord. The website and Discord must not disagree,
 * so a change to the bot text belongs here as well.
 */

export type StaffGuideSection = {
  heading: string;
  lines: string[];
};

export type StaffGuide = {
  slug: string;
  title: string;
  summary: string;
  url: string;
  sections: StaffGuideSection[];
};

export const STAFF_GUIDES: StaffGuide[] = [
  {
    slug: 'announcements',
    title: 'Announcements Guide',
    summary: 'Rules and format for news that the whole community sees.',
    url: '/guides/announcements',
    sections: [
      {
        heading: 'Purpose',
        lines: ['Use announcements for news that the whole community should see.'],
      },
      {
        heading: 'Before you post',
        lines: [
          'Check that the news is final. Do not announce a plan that can change.',
          'Get owner approval for dates, prices and partnerships.',
          'Use the Release Version from the NSS Versioning Standard.',
        ],
      },
      {
        heading: 'Format',
        lines: [
          'Title: short and clear. Six words or fewer.',
          'First line: what happened, in one sentence.',
          'Body: the details. Keep it under 200 words.',
          'Last line: what the reader should do next.',
        ],
      },
      {
        heading: 'Rules',
        lines: [
          'Do not mention @everyone unless an owner agrees.',
          'Do not post unreleased content or private links.',
          'Use the announcement panel. Do not type raw text in the channel.',
          'Read the post once more before you send it.',
        ],
      },
      {
        heading: 'After you post',
        lines: [
          'Check the post on a phone. Long lines look bad there.',
          'Answer questions in the thread, not in the channel.',
        ],
      },
    ],
  },
  {
    slug: 'dev-updates',
    title: 'Dev Updates Guide',
    summary: 'How to show progress between releases, with a build number.',
    url: '/guides/dev-updates',
    sections: [
      {
        heading: 'Purpose',
        lines: ['Show progress on a project between releases.'],
      },
      {
        heading: 'Before you post',
        lines: [
          'Use the Build Version from the NSS Versioning Standard.',
          'Say only what is already in the build.',
          'Ask the lead if a feature can be shown.',
        ],
      },
      {
        heading: 'Format',
        lines: [
          'Title: project name and build number.',
          'What changed since the last update.',
          'One image or short clip. No large files.',
          'Known issues, if any.',
          'What comes next. No dates unless the owner approved them.',
        ],
      },
      {
        heading: 'Rules',
        lines: [
          'Do not promise a release date.',
          'Do not show placeholder art without a label.',
          'Keep the post under 250 words.',
          'Use the same channel every time, so readers can follow the history.',
        ],
      },
    ],
  },
  {
    slug: 'leaks',
    title: 'Leaks Guide',
    summary: 'What the community may see before release, and what stays private.',
    url: '/guides/leaks',
    sections: [
      {
        heading: 'Purpose',
        lines: ['Control what the community may see before release.'],
      },
      {
        heading: 'Before you post',
        lines: [
          'Get owner approval for every leak post. No exceptions.',
          'Check the source. A rumour is not a leak.',
          'Remove names, user IDs and private messages.',
        ],
      },
      {
        heading: 'Format',
        lines: [
          'Title: Leak: <subject>.',
          'Mark the post as UNCONFIRMED unless an owner confirms it.',
          'Use the Alleged Version from the NSS Versioning Standard.',
          'Say where the information came from, if that is safe.',
        ],
      },
      {
        heading: 'Rules',
        lines: [
          'Never post source code, account data or private conversations.',
          'Never post content that a team member asked to keep private.',
          'If you are not sure, do not post. Ask an owner first.',
        ],
      },
      {
        heading: 'If a leak is false',
        lines: [
          'Edit the post, mark it as false, and tell the community.',
          'Do not delete it without an owner approval.',
        ],
      },
    ],
  },
];
