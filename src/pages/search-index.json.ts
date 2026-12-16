import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { COMMANDS, COMMAND_GROUPS, commandSlug } from '../lib/commands';
import { BOT_SYSTEMS } from '../lib/bot-systems';
import { STAFF_GUIDES } from '../lib/staff-guides';
import { BOT_FAQ, FAQ } from '../lib/faq';
import { ROADMAP } from '../lib/roadmap';
import { BOT_MODULES, MODULE_STATUS_LABEL } from '../lib/modules';
import { GLOSSARY } from '../lib/glossary';
import { categoryFor, docPath, getPlacesDocs } from '../lib/placesDocs';
import {
  POLICY_SCOPE_LABELS,
  isDraftDocument,
  policyPath,
  scopeOf,
} from '../lib/documents';

export const prerender = true;

/**
 * A single flat index the search page reads once. Every entry keeps its own
 * text so results can show a real snippet rather than a title match.
 *
 * `strip` removes Markdown punctuation but keeps the words, which is what
 * matters for search.
 */
const strip = (markdown: string): string =>
  markdown
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^[\s]*[-*+]\s+/gm, '')
    .replace(/^[\s]*\d+\.\s+/gm, '')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`>|]/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{2,}/g, '\n')
    .trim();

type IndexEntry = {
  type: string;
  title: string;
  url: string;
  section?: string;
  text: string;
};

const PAGES: IndexEntry[] = [
  { type: 'Page', title: 'Home', url: '/', text: 'Next Step Studios independent creative and software studio Candler Shaw volunteer contributors games software Discord bot. See the work, read the documents, official links.' },
  { type: 'Page', title: 'Projects', url: '/projects', text: 'Every project at the stage it is actually at. Status, category, sorting and filtering.' },
  { type: 'Page', title: 'Devlog', url: '/devlog', text: 'Notes from the work. Short entries about what is being built and what is unfinished.' },
  { type: 'Page', title: 'Command reference', url: '/commands', text: 'Every slash command in the Next Step Bot, with its options, grouped by system.' },
  { type: 'Page', title: 'Bot guide', url: '/bot', text: 'One page for each system in the Next Step Bot: tickets, suggestions, applications, staff profiles, leave of absence, giveaways, counting, economy, leveling, polls, welcome, announcements, rules, purge and staff guides.' },
  { type: 'Page', title: 'Moderation', url: '/moderation', text: 'Warn, timeout, kick, ban, unban, softban, note, cases and strikes. Strike points of 1, 2, 3 and 5, an automatic timeout at 3 points, an automatic ban at 15 points, and points that never expire.' },
  { type: 'Page', title: 'Appeals', url: '/appeals', text: 'How to appeal a warning, timeout, kick or ban, with the four form questions: case number, what happened, why it should change, and anything else.' },
  { type: 'Page', title: 'Search', url: '/search', text: 'Search every policy, devlog entry, command, FAQ answer and page on the site. The index is a file; nothing is sent anywhere.' },
  { type: 'Page', title: 'How Step works', url: '/step', text: 'What Step can answer, how it handles a question, and why it is local only with no API, account or conversation storage.' },
  { type: 'Page', title: 'Press & brand', url: '/press', text: 'Press boilerplate, quick facts, every current logo file at four sizes in PNG, JPG and SVG, the palette, type guidance, usage rules, the retired neon emblem, the superseded white-tile edition and the complete brand kit ZIP.' },
  { type: 'Page', title: 'Official links', url: '/links', text: 'Every official link in one place, mirroring the bot links panel.' },
  { type: 'Page', title: 'About', url: '/about', text: 'The studio, the operator, the contributors, how it works and what it is for.' },
  { type: 'Page', title: 'Team', url: '/team', text: 'The people who contribute to Next Step Studios: the operator and the volunteer contributors, with what each one works on.' },
  { type: 'Page', title: 'Policies', url: '/policies', text: 'Public policy documents in two published scopes: seven for the Discord bot, covering privacy, terms, acceptable use, community guidelines, moderation, data retention and security; four for the website, covering privacy, terms, copyright and security. Places Left Behind documents are published separately.' },
  { type: 'Page', title: 'Places Left Behind documentation', url: '/docs/places-left-behind', text: 'The Places Left Behind licensing, policy and engineering documents, reproduced from the game repository with their source versions and statuses. Current documents, drafts and future drafts are labelled individually.' },
  { type: 'Page', title: 'Downloads', url: '/downloads', text: 'Documents, brand and press files, and any game, app, tool or media builds. Every policy in Markdown, plain text, print layout and PDF, plus one combined file.' },
  { type: 'Page', title: 'Roadmap', url: '/roadmap', text: 'What is in development, what is planned and what is already live.' },
  { type: 'Page', title: 'FAQ', url: '/faq', text: 'Questions about the bot, the server, data, moderation, privacy and this website.' },
  { type: 'Page', title: 'Changelog', url: '/changelog', text: 'What changed on this website, version by version.' },
  { type: 'Page', title: 'Status', url: '/status', text: 'The current state of the website, the documents and the bot.' },
  { type: 'Page', title: 'Stack', url: '/stack', text: 'What the website and the bot are built with, and what is deliberately absent.' },
  { type: 'Page', title: 'Contact', url: '/contact', text: 'Email, privacy requests and support ticket guidance.' },
  { type: 'Page', title: 'Module register', url: '/modules', text: 'Every module in the Next Step Bot source with its commands, status and data touchpoints.' },
  { type: 'Page', title: 'Trust centre', url: '/trust', text: 'Policies, security, retention, data requests, status and how to verify the claims.' },
  { type: 'Page', title: 'Now', url: '/now', text: 'A dated snapshot of what Next Step Studios is working on now: the Discord bot, the public documents, this website, and what has deliberately not started.' },
  { type: 'Page', title: 'NOVA OS', url: '/nova', text: 'NOVA OS is an operating system built from scratch in Rust, not based on Linux, Unix or Windows. The name is provisional. The kernel boots through UEFI and Limine in QEMU, prints a serial banner and halts. There is no memory manager, driver, desktop or installer yet.' },
  { type: 'Page', title: 'Glossary', url: '/glossary', text: 'Plain-language definitions of ticket, escalation, retention, transcript, infraction and more.' },
  { type: 'Page', title: 'Sitemap', url: '/sitemap', text: 'Every page on the site in one list, including projects, policy documents, bot modules, devlog entries and the machine-readable exports.' },
];

export const GET: APIRoute = async () => {
  const policies = await getCollection('policies');
  const posts = await getCollection('devlog');
  const projects = await getCollection('projects');
  const placesDocs = await getPlacesDocs();

  const entries: IndexEntry[] = [
    ...PAGES,
    ...projects.map((project) => ({
      type: 'Project',
      title: project.data.title,
      url: `/projects/${project.id}`,
      section: project.data.category,
      text: strip(`${project.data.tagline} ${project.data.summary} ${project.body ?? ''}`),
    })),
    ...policies.map((policy) => ({
      type: 'Policy',
      title: policy.data.title,
      url: policyPath(policy.id),
      section: `${POLICY_SCOPE_LABELS[scopeOf(policy.id)]} · ${isDraftDocument(policy.data.docStatus) ? 'Draft' : 'Current'}`,
      text: strip(`${policy.data.summary} ${policy.data.plainSummary} ${policy.body ?? ''}`),
    })),
    ...placesDocs.map((doc) => ({
      type: 'Documentation',
      title: doc.data.title,
      url: docPath(doc),
      section: `Places Left Behind · ${categoryFor(doc.data.category).label} · ${doc.data.docStatus}`,
      text: strip(`${doc.data.summary} ${doc.data.version} ${doc.body ?? ''}`),
    })),
    ...posts.map((post) => ({
      type: 'Devlog',
      title: post.data.title,
      url: `/devlog/${post.id}`,
      section: post.data.tags.join(' · '),
      text: strip(`${post.data.summary} ${post.body ?? ''}`),
    })),
    ...COMMAND_GROUPS.flatMap((group) =>
      COMMANDS.filter((command) => command.group === group.id).map((command) => ({
        type: 'Command',
        title: `/${command.name}`,
        url: `/commands#cmd-${commandSlug(command.name)}`,
        section: group.label,
        text: `${command.description} ${command.note ?? ''}`,
      })),
    ),
    ...FAQ.map((entry) => ({
      type: 'FAQ',
      title: entry.question,
      url: '/faq',
      text: entry.answer,
    })),
    ...BOT_FAQ.flatMap((category) =>
      category.questions.map((entry) => ({
        type: 'Bot FAQ',
        title: entry.question,
        url: `/faq#bot-faq-${entry.id}`,
        section: category.name,
        text: entry.answer,
      })),
    ),
    ...ROADMAP.map((item) => ({
      type: 'Roadmap',
      title: item.title,
      url: '/roadmap',
      section: item.status,
      text: `${item.summary} ${item.points.join(' ')}`,
    })),
    ...BOT_SYSTEMS.map((system) => ({
      type: 'Bot system',
      title: system.name,
      url: `/bot/${system.id}`,
      section: 'Bot guide',
      text: `${system.summary} ${system.sections.map((section) => `${section.heading} ${(section.body ?? []).join(' ')} ${(section.list ?? []).join(' ')}`).join(' ')}`,
    })),
    ...STAFF_GUIDES.map((guide) => ({
      type: 'Staff guide',
      title: guide.title,
      url: guide.url,
      section: 'Staff guides',
      text: `${guide.summary} ${guide.sections.map((section) => `${section.heading} ${section.lines.join(' ')}`).join(' ')}`,
    })),
    ...BOT_MODULES.map((module) => ({
      type: 'Module',
      title: module.name,
      url: `/modules/${module.id}`,
      section: MODULE_STATUS_LABEL[module.status],
      text: `${module.summary} ${(module.commands ?? []).join(' ')}`,
    })),
    ...GLOSSARY.flatMap((group) =>
      group.terms.map((term) => ({
        type: 'Glossary',
        title: term.term,
        url: `/glossary#${term.term.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        section: `Glossary · ${group.letter}`,
        text: term.definition,
      })),
    ),
  ];

  return new Response(JSON.stringify(entries), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
