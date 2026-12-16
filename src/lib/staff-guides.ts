/**
 * The staff guides, generated from bot/core/config/staff_guides.py.
 *
 * `tools/sync_website.py` in the bot repository parses the guide text the bot
 * shows in Discord and writes `src/data/bot/staff-guides.json`. This file
 * reads that JSON, so the website and Discord show the same guides.
 */

import staffGuides from '../data/bot/staff-guides.json';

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

export const STAFF_GUIDES: StaffGuide[] = staffGuides.map((guide) => ({
  slug: guide.slug,
  title: guide.title,
  summary: guide.summary,
  url: guide.url,
  sections: guide.sections.map((section) => ({
    heading: section.heading,
    lines: [...section.lines],
  })),
}));
