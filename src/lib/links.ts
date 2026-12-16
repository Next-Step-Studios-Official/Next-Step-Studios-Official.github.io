/**
 * The official links, generated from bot/core/config/links.py.
 *
 * `tools/sync_website.py` in the bot repository reads the bot's links config
 * and writes `src/data/bot/links.json`. This file reads that JSON.
 *
 * Rules this file keeps:
 *  - It is a copy, not a link to the bot's disk. The site builds on its own.
 *  - If a link is not official, it does not belong here.
 *  - A disabled entry is kept in the file but never rendered.
 *  - `accent` is the brand colour used by the bot's selection embed.
 *  - The sync tool removes the private Discord channel link from the email
 *    notice before it writes the JSON.
 */

import linksData from '../data/bot/links.json';

export const DOCS_REPO_URL = 'https://github.com/Next-Step-Studios-Official/bot-documentation';
/** The GitHub policies directory, kept as a secondary reference. */
export const DOCS_POLICIES_URL = `${DOCS_REPO_URL}/tree/main/policies`;

/** Alias used by older documentation links; the site's own page is primary. */
export const DOCS_MIRROR_URL = DOCS_POLICIES_URL;

export type LinkSectionId =
  | 'website'
  | 'social'
  | 'community'
  | 'development'
  | 'policies'
  | 'contact';

export type LinkSection = {
  id: LinkSectionId;
  /** Same heading the bot uses in its embed field. */
  title: string;
  description: string;
};

/** The bot's SECTION_ORDER, in the same order. */
export const LINK_SECTIONS: LinkSection[] = linksData.sections.map((section) => ({
  id: section.id as LinkSectionId,
  title: section.title,
  description: section.description,
}));

export type LinkEntryType = 'link' | 'email' | 'notice';

export type LinkEntry = {
  /** Same id as the bot's config. Keep these stable. */
  id: string;
  name: string;
  section: LinkSectionId;
  type: LinkEntryType;
  description: string;
  /** HTTPS URL for links, a site-relative path for internal pages, or the address for email entries. */
  url?: string;
  /** Informational text; no URL. */
  notice?: string;
  /** Brand colour, as used by the bot's selection embed. */
  accent?: string;
  enabled: boolean;
};

/** The bot's LINKS list, with the private Discord channel URL removed. */
export const LINKS: LinkEntry[] = linksData.entries.map((entry) => ({
  id: entry.id,
  name: entry.name,
  section: entry.section as LinkSectionId,
  type: entry.type as LinkEntryType,
  description: entry.description,
  ...(entry.url ? { url: entry.url } : {}),
  ...(entry.notice ? { notice: entry.notice } : {}),
  ...(entry.accent ? { accent: entry.accent } : {}),
  enabled: entry.enabled,
}));

const isSitePath = (value: string) => value.startsWith('/') && !value.startsWith('//');
const isHttpsUrl = (value: string) => /^https:\/\/[^\s]+$/i.test(value);
const isEmail = (value: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value);

/**
 * An enabled entry is only rendered when it actually has a destination. This
 * keeps a half-finished entry from becoming a button that goes nowhere.
 */
const hasDestination = (entry: LinkEntry): boolean => {
  if (entry.type === 'notice') return Boolean(entry.notice?.trim());
  const value = entry.url?.trim() ?? '';
  if (entry.type === 'email') return isEmail(value);
  return isSitePath(value) || isHttpsUrl(value);
};

export const enabledLinks = (): LinkEntry[] =>
  LINKS.filter((entry) => entry.enabled && hasDestination(entry));

/**
 * Official external profiles for schema.org `sameAs`. Site-relative paths and
 * the policy page are excluded: they are pages on this site, not identities
 * elsewhere.
 */
export const sameAsLinks = (): string[] =>
  enabledLinks().flatMap((entry) =>
    entry.type === 'link' &&
    entry.id !== 'official_policies' &&
    entry.url &&
    isHttpsUrl(entry.url)
      ? [entry.url]
      : [],
  );
