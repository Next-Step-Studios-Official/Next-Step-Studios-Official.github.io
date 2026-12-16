/**
 * The bot's slash-command register, generated from the bot source.
 *
 * `tools/sync_website.py` in the bot repository loads the cogs offline and
 * writes `src/data/bot/commands.json`. This file adds the display groups and
 * reads that JSON. Do not edit the command list by hand: change the bot and
 * run the sync tool.
 */

import botCommands from '../data/bot/commands.json';

export type CommandGroupId =
  | 'tickets'
  | 'suggestions'
  | 'applications'
  | 'staff-profiles'
  | 'loa'
  | 'giveaways'
  | 'counting'
  | 'economy'
  | 'leveling'
  | 'polls'
  | 'welcome'
  | 'announcements'
  | 'rules'
  | 'purge'
  | 'moderation'
  | 'roles'
  | 'faq'
  | 'fun'
  | 'staff-guides'
  | 'admin';

export type CommandOption = {
  /** The option name as typed, without the dash. */
  name: string;
  /** Discord option type, in plain words. */
  type: string;
  required: boolean;
  description: string;
};

export type BotCommand = {
  /** The full command as typed in Discord, without the leading slash. */
  name: string;
  group: CommandGroupId;
  description: string;
  options?: CommandOption[];
  /** A caveat worth showing next to the command. */
  note?: string;
};

export const COMMAND_GROUPS: {
  id: CommandGroupId;
  label: string;
  blurb: string;
  icon: string;
  /** The bot page that explains this group, when there is one. */
  page?: string;
}[] = [
  {
    id: 'tickets',
    label: 'Tickets',
    blurb: 'Private support channels, from the request to the transcript.',
    icon: '▣',
    page: '/bot/tickets',
  },
  {
    id: 'suggestions',
    label: 'Suggestions',
    blurb: 'Member ideas, votes and staff decisions.',
    icon: '◇',
    page: '/bot/suggestions',
  },
  {
    id: 'applications',
    label: 'Applications',
    blurb: 'Application forms, review, interviews and records.',
    icon: '▤',
    page: '/bot/applications',
  },
  {
    id: 'staff-profiles',
    label: 'Staff profiles',
    blurb: 'The profile each staff member writes about their role.',
    icon: '▥',
    page: '/bot/staff-profiles',
  },
  {
    id: 'loa',
    label: 'Leave of absence',
    blurb: 'Staff leave requests and their review.',
    icon: '▦',
    page: '/bot/loa',
  },
  {
    id: 'giveaways',
    label: 'Giveaways',
    blurb: 'Hosting, entries, winners and prize pictures.',
    icon: '★',
    page: '/bot/giveaways',
  },
  {
    id: 'counting',
    label: 'Counting',
    blurb: 'The counting channel and its rewards.',
    icon: '⌗',
    page: '/bot/counting',
  },
  {
    id: 'economy',
    label: 'Economy',
    blurb: 'Coins, the daily reward and the shop.',
    icon: '🪙',
    page: '/bot/economy',
  },
  {
    id: 'leveling',
    label: 'Leveling',
    blurb: 'Chat XP, levels and level roles.',
    icon: '▲',
    page: '/bot/leveling',
  },
  {
    id: 'polls',
    label: 'Polls',
    blurb: 'Staff polls with choices and a close time.',
    icon: '◭',
    page: '/bot/polls',
  },
  {
    id: 'welcome',
    label: 'Welcome and onboarding',
    blurb: 'Join messages, goodbye messages and the onboarding steps.',
    icon: '◈',
    page: '/bot/welcome',
  },
  {
    id: 'announcements',
    label: 'Announcements',
    blurb: 'Composing and publishing staff announcements.',
    icon: '◆',
    page: '/bot/announcements',
  },
  {
    id: 'rules',
    label: 'Rules',
    blurb: 'Publishing the server rules as a paged embed.',
    icon: '▧',
    page: '/bot/rules',
  },
  {
    id: 'purge',
    label: 'Purge',
    blurb: 'Filtered bulk message removal, with a logged reason.',
    icon: '⌫',
    page: '/bot/purge',
  },
  {
    id: 'moderation',
    label: 'Moderation',
    blurb: 'Warnings, timeouts, kicks, bans, cases, strikes and channel tools.',
    icon: '⚖',
    page: '/moderation',
  },
  {
    id: 'staff-guides',
    label: 'Staff guides',
    blurb: 'The staff guides, open in Discord or read here.',
    icon: '▤',
    page: '/bot/staff-guides',
  },
  {
    id: 'roles',
    label: 'Roles',
    blurb: 'Self-service role selection.',
    icon: '▨',
    page: '/bot/roles',
  },
  {
    id: 'faq',
    label: 'FAQ',
    blurb: 'The public and staff FAQ panels.',
    icon: '?',
    page: '/bot/faq',
  },
  {
    id: 'fun',
    label: 'Fun',
    blurb: 'Small, low-stakes commands for a server to play with.',
    icon: '✦',
  },
  {
    id: 'admin',
    label: 'Studio pages and maintenance',
    blurb: 'The About Us, links and versioning panels, plus ping and restart.',
    icon: '◌',
  },
];

type GeneratedCommand = {
  name: string;
  group: string;
  description: string;
  options?: CommandOption[];
  note?: string;
};

export const COMMANDS: BotCommand[] = (botCommands as GeneratedCommand[]).map((command) => ({
  name: command.name,
  group: command.group as CommandGroupId,
  description: command.description,
  ...(command.options && command.options.length > 0 ? { options: command.options } : {}),
  ...(command.note ? { note: command.note } : {}),
}));

/**
 * Commands the studio intends to add. Kept out of `COMMANDS` so the count of
 * source commands stays honest: these do not exist in the cogs yet.
 */
export const PLANNED_COMMANDS: BotCommand[] = [
  {
    name: 'help',
    group: 'admin',
    description: 'List the bot commands, with a pointer to the full reference on this website.',
    note: 'Planned - not in source yet',
  },
];

export const commandsByGroup = (): { group: (typeof COMMAND_GROUPS)[number]; commands: BotCommand[] }[] =>
  COMMAND_GROUPS.map((group) => ({
    group,
    commands: COMMANDS.filter((command) => command.group === group.id),
  }));

export const commandCountByGroup = (id: CommandGroupId): number =>
  COMMANDS.filter((command) => command.group === id).length;

/** Every command that belongs to one or more groups, in register order. */
export const commandsForGroups = (ids: CommandGroupId[]): BotCommand[] =>
  COMMANDS.filter((command) => ids.includes(command.group));

export const commandSlug = (name: string): string => name.replace(/\s+/g, '-');
