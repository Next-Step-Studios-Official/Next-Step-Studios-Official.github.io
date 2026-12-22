import { getCollection, render } from 'astro:content';
import { BOT_MODULES } from './modules';
import { COMMANDS, COMMAND_GROUPS, commandSlug } from './commands';
import { POLICY_SCOPE_LABELS, isDraftDocument, policyPath, scopeOf } from './documents';

/**
 * Every destination the Ctrl+K palette can jump to.
 *
 * This list used to be built inside Base.astro and inlined into every page as
 * JSON, which put about 38 KB of the same data on all 151 pages. It is now
 * served once from `/palette-index.json` and fetched when the palette opens.
 */
export type PaletteItem = {
  title: string;
  href: string;
  kind: string;
  meta?: string;
};

const formatDate = (date: Date) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);

export async function getPaletteItems(): Promise<PaletteItem[]> {
  const projects = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  const posts = (await getCollection('devlog')).sort(
    (b, a) => a.data.date.valueOf() - b.data.date.valueOf(),
  );
  const policies = (await getCollection('policies')).sort((a, b) => a.data.order - b.data.order);

  const tags = [...new Set(posts.flatMap((post) => post.data.tags))];

  /** Section headings, so the palette can jump straight into a document. */
  const policySections = (
    await Promise.all(
      policies.map(async (policy) => ({
        policy,
        headings: (await render(policy)).headings.filter((heading) => heading.depth === 2),
      })),
    )
  ).flatMap(({ policy, headings }) =>
    headings.map((heading) => ({
      title: heading.text,
      href: `${policyPath(policy.id)}#${heading.slug}`,
      kind: 'Section',
      meta: policy.data.shortTitle,
    })),
  );

  return [
    { title: 'Home', href: '/', kind: 'Page', meta: 'Studio overview' },
    { title: 'Now', href: '/now', kind: 'Page', meta: 'What is being built this month' },
    { title: 'Projects', href: '/projects', kind: 'Page', meta: 'Current work' },
    { title: 'Devlog', href: '/devlog', kind: 'Page', meta: 'Notes from the work' },
    { title: 'Command reference', href: '/commands', kind: 'Page', meta: `${COMMANDS.length} commands` },
    { title: 'Search', href: '/search', kind: 'Page', meta: 'Full text' },
    { title: 'How Step works', href: '/step', kind: 'Page', meta: 'Local guide' },
    { title: 'Links', href: '/links', kind: 'Page', meta: 'Every official link' },
    { title: 'About', href: '/about', kind: 'Page', meta: 'The studio' },
    { title: 'Team', href: '/team', kind: 'Page', meta: 'Who contributes' },
    { title: 'Roadmap', href: '/roadmap', kind: 'Page', meta: 'What is next' },
    { title: 'Changelog', href: '/changelog', kind: 'Page', meta: 'Release record' },
    { title: 'Status', href: '/status', kind: 'Page', meta: 'Current state' },
    { title: 'Stack', href: '/stack', kind: 'Page', meta: 'What it runs on' },
    { title: 'Lumel 2.0.0', href: '/lumel', kind: 'Page', meta: 'Language, Learn app and downloads' },
    { title: 'FAQ', href: '/faq', kind: 'Page', meta: 'Straight answers' },
    { title: 'Bot guide', href: '/bot', kind: 'Page', meta: 'One page per system' },
    { title: 'Moderation', href: '/moderation', kind: 'Page', meta: 'Actions and strike points' },
    { title: 'Appeals', href: '/appeals', kind: 'Page', meta: 'Appeal form' },
    { title: 'Bot modules', href: '/modules', kind: 'Page', meta: `${BOT_MODULES.length} modules` },
    { title: 'Trust centre', href: '/trust', kind: 'Page', meta: 'Data, security, requests' },
    { title: 'Glossary', href: '/glossary', kind: 'Page', meta: 'Terms defined' },
    { title: 'Press & brand', href: '/press', kind: 'Page', meta: 'Facts, files and the archive' },
    { title: 'Sitemap', href: '/sitemap', kind: 'Page', meta: 'Every page' },
    { title: 'Policies', href: '/policies', kind: 'Page', meta: 'Bot and website documents' },
    { title: 'Downloads', href: '/downloads', kind: 'Page', meta: 'Every document as a file' },
    { title: 'Contact', href: '/contact', kind: 'Page', meta: 'Email and privacy requests' },
    ...projects.map((project) => ({
      title: project.data.title,
      href: `/projects/${project.id}`,
      kind: 'Project',
      meta: project.data.category,
    })),
    ...policies.map((policy) => ({
      title: policy.data.shortTitle,
      href: policyPath(policy.id),
      kind: 'Policy',
      meta: `${POLICY_SCOPE_LABELS[scopeOf(policy.id)]} · v${policy.data.version} · ${isDraftDocument(policy.data.docStatus) ? 'draft' : 'current'}`,
    })),
    ...posts.map((post) => ({
      title: post.data.title,
      href: `/devlog/${post.id}`,
      kind: 'Devlog',
      meta: formatDate(post.data.date),
    })),
    ...COMMAND_GROUPS.flatMap((group) =>
      COMMANDS.filter((command) => command.group === group.id).map((command) => ({
        title: `/${command.name}`,
        href: `/commands#cmd-${commandSlug(command.name)}`,
        kind: 'Command',
        meta: group.label,
      })),
    ),
    ...tags.map((tag) => ({
      title: `#${tag}`,
      href: `/devlog/tag/${tag}`,
      kind: 'Tag',
      meta: 'Devlog',
    })),
    // Section-level jumps last, so the first screen of an empty palette is pages.
    ...policySections,
  ];
}
