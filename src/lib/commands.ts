/**
 * The bot's slash-command register, read from its cogs.
 *
 * Every entry is a command that exists in the bot source, grouped by the system
 * it belongs to. Names, options and descriptions come from the code, not from
 * marketing copy. A command existing is not the same claim as a command that
 * has been exercised end to end in the server.
 *
 * `scripts/make-cheatsheet.mjs` reads this file as text, so each command stays
 * on one line and each description avoids apostrophes.
 */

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

const opt = (name: string, type: string, required: boolean, description: string): CommandOption => ({
  name,
  type,
  required,
  description,
});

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
    blurb: 'The three staff guides, open in Discord or read here.',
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

export const COMMANDS: BotCommand[] = [
  // ------------------------------------------------------------------ tickets
  { name: 'ticket-panel', group: 'tickets', description: 'Post the public ticket creation panel.' },
  { name: 'create', group: 'tickets', description: 'Create a new support ticket.', options: [opt('ticket_type', 'Choice', true, 'One of the nine ticket types.')] },
  { name: 'ticket-claim', group: 'tickets', description: 'Claim the current ticket.' },
  { name: 'ticket-unclaim', group: 'tickets', description: 'Unclaim the current ticket.' },
  { name: 'ticket-waiting', group: 'tickets', description: 'Start a 24-hour deadline for the ticket creator to respond.' },
  { name: 'ticket-ready', group: 'tickets', description: 'Compatibility alias: mark a ticket as waiting for its creator.' },
  { name: 'ticket-close', group: 'tickets', description: 'Request closure of this ticket, with a configured grace period.' },
  { name: 'ticket-close-now', group: 'tickets', description: 'Immediately close the current ticket (staff only).', note: 'Staff only' },
  { name: 'ticket-reopen', group: 'tickets', description: 'Reopen a closed ticket.' },
  { name: 'ticket-transcript', group: 'tickets', description: 'Generate a transcript for a ticket.', options: [opt('channel', 'Text channel', false, 'The ticket channel. Empty uses the current channel.')] },
  { name: 'ticket force-close', group: 'tickets', description: 'Immediately close a ticket after confirmation. Staff and owners only.', options: [opt('reason', 'Text', true, 'Explain why this ticket must be force-closed.')], note: 'Staff and owners only' },
  { name: 'escalate', group: 'tickets', description: 'Escalate the current ticket to a designated team.', options: [opt('escalation_type', 'Choice', true, 'Owner review, technical escalation or management review.')] },
  { name: 'reset-counter', group: 'tickets', description: 'Reset ticket numbering. Owner only.', options: [opt('ticket_type', 'Choice', true, 'The ticket type whose counter is reset.')], note: 'Owner only' },

  // -------------------------------------------------------------- suggestions
  { name: 'suggest', group: 'suggestions', description: 'Submit a suggestion to the server.', options: [opt('category', 'Text', true, 'One of the nine suggestion categories.'), opt('anonymous', 'Yes or no', false, 'Hide your name from the public post.')] },
  { name: 'suggestion-search', group: 'suggestions', description: 'Search suggestions by title or description.', options: [opt('query', 'Text', true, 'Words to look for.')] },
  { name: 'suggestion-status', group: 'suggestions', description: 'Change the status of a suggestion.', options: [opt('suggestion_id', 'Text', true, 'The suggestion ID.'), opt('status', 'Choice', true, 'The new status.'), opt('reason', 'Text', false, 'Why the status changed.'), opt('publish_reason', 'Yes or no', false, 'Post the reason publicly.')] },
  { name: 'suggestion-cleanup', group: 'suggestions', description: 'Permanently remove suggestion records.', options: [opt('mode', 'Choice', true, 'What to remove.'), opt('suggestion_id', 'Text', false, 'One suggestion ID, when the mode needs it.')], note: 'Owner only' },

  // ------------------------------------------------------------- applications
  { name: 'applications_panel', group: 'applications', description: 'Publish the applications panel.' },
  { name: 'status', group: 'applications', description: 'Privately check the status of your application.', options: [opt('application_id', 'Integer', true, 'The application ID.')] },
  { name: 'list', group: 'applications', description: 'List recent applications for authorized staff.', options: [opt('application_type', 'Text', false, 'Filter by type, such as staff or developer.'), opt('status', 'Text', false, 'Filter by status.')], note: 'Staff only' },
  { name: 'audit', group: 'applications', description: 'View audit history for an application.', options: [opt('application_id', 'Integer', true, 'The application ID.')], note: 'Staff only' },
  { name: 'interview_request', group: 'applications', description: 'Submit availability for an application interview.', options: [opt('application_id', 'Integer', true, 'The application ID.')] },
  { name: 'interview_publish_slot', group: 'applications', description: 'Publish a proposed interview slot for an application.' },
  { name: 'interview_confirm', group: 'applications', description: 'Confirm a proposed interview slot.', options: [opt('interview_id', 'Integer', true, 'The interview ID.')] },
  { name: 'cleanup', group: 'applications', description: 'Remove application records after owner confirmation.', options: [opt('mode', 'Text', true, 'What to remove.'), opt('application_type', 'Text', false, 'Limit the clean-up to one type.'), opt('application_id', 'Integer', false, 'Limit the clean-up to one application.')], note: 'Owner only' },
  { name: 'reset', group: 'applications', description: 'Reset application records after owner confirmation.', note: 'Owner only' },

  // ----------------------------------------------------------- staff profiles
  { name: 'staff-profile', group: 'staff-profiles', description: 'Create, view, post or delete your staff profile.' },
  { name: 'staff-profile-delete', group: 'staff-profiles', description: 'Delete your staff profile.' },

  // --------------------------------------------------------------------- loa
  { name: 'loa my', group: 'loa', description: 'View your recent LOA requests.' },
  { name: 'loa panel', group: 'loa', description: 'Post the LOA request panel.', note: 'Staff only' },
  { name: 'loa status', group: 'loa', description: 'View an LOA request status.', options: [opt('request_id', 'Text', true, 'The LOA request ID, including its prefix.')] },
  { name: 'loa export', group: 'loa', description: 'Export LOA requests to a CSV file.', note: 'Staff only' },

  // --------------------------------------------------------------- giveaways
  { name: 'giveaway create', group: 'giveaways', description: 'Create a giveaway with a prize, duration and winner count.', note: 'Staff only' },
  { name: 'giveaway end', group: 'giveaways', description: 'End an active giveaway immediately.', options: [opt('giveaway_id', 'Integer', true, 'The giveaway ID.')], note: 'Staff only' },
  { name: 'giveaway cancel', group: 'giveaways', description: 'Cancel an active giveaway.', options: [opt('giveaway_id', 'Integer', true, 'The giveaway ID.')], note: 'Staff only' },
  { name: 'giveaway reroll', group: 'giveaways', description: 'Reroll an eligible winner position.', options: [opt('giveaway_id', 'Integer', true, 'The giveaway ID.'), opt('position', 'Integer', true, 'The winner position to replace.')], note: 'Staff only' },
  { name: 'giveaway list', group: 'giveaways', description: 'View giveaways in this server.', note: 'Staff only' },
  { name: 'giveaway info', group: 'giveaways', description: 'View information about a giveaway.', options: [opt('giveaway_id', 'Integer', true, 'The giveaway ID.')], note: 'Staff only' },
  { name: 'giveaway attach', group: 'giveaways', description: 'Add up to five pictures to a giveaway. Only staff see them.', options: [opt('giveaway_id', 'Integer', true, 'The giveaway ID.'), opt('picture_1', 'File', false, 'A picture file.'), opt('picture_2', 'File', false, 'A picture file.'), opt('picture_3', 'File', false, 'A picture file.'), opt('picture_4', 'File', false, 'A picture file.'), opt('picture_5', 'File', false, 'A picture file.')], note: 'Host only' },
  { name: 'giveaway images', group: 'giveaways', description: 'View the pictures stored for a giveaway. Staff only.', options: [opt('giveaway_id', 'Integer', true, 'The giveaway ID.')], note: 'Host only' },
  { name: 'giveaway settings', group: 'giveaways', description: 'Edit the text that blocks other staff from the pictures.', note: 'Staff only' },
  { name: 'giveaway claim', group: 'giveaways', description: 'Confirm a winner prize claim.', options: [opt('giveaway_id', 'Integer', true, 'The giveaway ID.'), opt('winner', 'Member', true, 'The winner who claimed.')], note: 'Staff only' },

  // ---------------------------------------------------------------- counting
  { name: 'counting-setup', group: 'counting', description: 'Open the counting setup panel.', note: 'Staff only' },

  // ----------------------------------------------------------------- economy
  { name: 'balance', group: 'economy', description: 'Show your coins or the coins of another member.', options: [opt('member', 'Member', false, 'Another member. Empty shows your own balance.')] },
  { name: 'daily', group: 'economy', description: 'Claim your daily coins.' },
  { name: 'pay', group: 'economy', description: 'Give some of your coins to another member.', options: [opt('member', 'Member', true, 'Who receives the coins.'), opt('amount', 'Integer', true, 'How many coins to give, from 1 to 1000000.')] },
  { name: 'leaderboard', group: 'economy', description: 'Show the members with the most coins.' },
  { name: 'shop', group: 'economy', description: 'Show the items you can buy with coins.' },
  { name: 'buy', group: 'economy', description: 'Buy an item from the coin shop.', options: [opt('item', 'Text', true, 'The item key or name.')] },
  { name: 'inventory', group: 'economy', description: 'Show the items you bought.' },
  { name: 'economy-admin', group: 'economy', description: 'Staff only: add coins to or remove coins from a member.', options: [opt('action', 'Choice', true, 'Add or remove.'), opt('member', 'Member', true, 'The member to change.'), opt('amount', 'Integer', true, 'How many coins, from 1 to 1000000.')], note: 'Staff only' },
  { name: 'shop-set-role', group: 'economy', description: 'Staff only: choose the role that a shop item gives.', options: [opt('item', 'Choice', true, 'The shop item.'), opt('role', 'Role', true, 'The role the item gives.')], note: 'Staff only' },

  // ---------------------------------------------------------------- leveling
  { name: 'rank', group: 'leveling', description: 'Show XP and level for you or another member.', options: [opt('member', 'Text', false, 'A member name or user ID. Empty shows your own rank.')] },
  { name: 'level-leaderboard', group: 'leveling', description: 'Show the members with the most level XP.' },
  { name: 'level-admin add', group: 'leveling', description: 'Add XP to a member.', options: [opt('member', 'Text', true, 'A member name or user ID.'), opt('xp', 'Integer', true, 'The amount of XP to add.')], note: 'Staff only' },
  { name: 'level-admin remove', group: 'leveling', description: 'Remove XP from a member.', options: [opt('member', 'Text', true, 'A member name or user ID.'), opt('xp', 'Integer', true, 'The amount of XP to remove.')], note: 'Staff only' },
  { name: 'level-admin reset', group: 'leveling', description: 'Remove all XP from a member, or from everyone.', options: [opt('member', 'Text', false, 'A member name or user ID. Empty resets everyone with XP.')], note: 'Staff only' },

  // ------------------------------------------------------------------- polls
  { name: 'polls-setup', group: 'polls', description: 'Set the polls channel and post the polls panel.', options: [opt('channel', 'Text channel', true, 'The channel that holds the polls panel.')], note: 'Staff only' },

  // ----------------------------------------------------------------- welcome
  { name: 'welcome-setup', group: 'welcome', description: 'Set the welcome, goodbye and onboarding channels and roles.', options: [opt('channel', 'Text channel', false, 'The welcome channel.'), opt('member_role', 'Role', false, 'A role given to new members.'), opt('onboarding_channel', 'Text channel', false, 'Where the onboarding steps are shown.'), opt('goodbye_channel', 'Text channel', false, 'The goodbye channel.'), opt('completion_role', 'Role', false, 'A role given after onboarding.')], note: 'Staff only' },
  { name: 'welcome-show', group: 'welcome', description: 'Show the current welcome and onboarding setup.', note: 'Staff only' },
  { name: 'welcome-test', group: 'welcome', description: 'Show what the welcome message looks like.', note: 'Staff only' },
  { name: 'onboarding', group: 'welcome', description: 'Start or continue your server onboarding.' },
  { name: 'onboarding-start', group: 'welcome', description: 'Start or restart onboarding for one member.', options: [opt('member', 'Member', true, 'The member.')], note: 'Staff only' },
  { name: 'onboarding-reset', group: 'welcome', description: 'Clear onboarding progress for one member.', options: [opt('member', 'Member', true, 'The member.')], note: 'Staff only' },
  { name: 'onboarding-status', group: 'welcome', description: 'Show the onboarding status of one member.', options: [opt('member', 'Member', true, 'The member.')], note: 'Staff only' },

  // ----------------------------------------------------------- announcements
  { name: 'announce', group: 'announcements', description: 'Create and publish an announcement.', note: 'Staff only' },

  // ------------------------------------------------------------------ rules
  { name: 'rules', group: 'rules', description: 'Publish or synchronize the official Next Step Studios rules.', note: 'Staff only' },

  // ------------------------------------------------------------------ purge
  { name: 'purge', group: 'purge', description: 'Delete messages from a selected server channel.', options: [opt('reason', 'Text', true, 'Why are you deleting these messages? This is written to the log.'), opt('channel', 'Text channel', false, 'The text channel to purge. Defaults to the current channel.'), opt('user', 'User', false, 'Only delete messages from this member.'), opt('role', 'Role', false, 'Only delete messages from members with this role.'), opt('member_type', 'Text', false, 'Only delete messages from humans, or only from bots.'), opt('before', 'Text', false, 'Only delete messages sent before this day (YYYY-MM-DD).'), opt('after', 'Text', false, 'Only delete messages sent on or after this day (YYYY-MM-DD).'), opt('content', 'Text', false, 'Only delete messages with links, or only messages with files.'), opt('limit', 'Integer', false, 'Maximum number of matching messages to delete, from 1 to 1000. Leave empty for all.'), opt('include_pinned', 'Yes or no', false, 'Also delete pinned messages.')], note: 'Staff only' },

  // ------------------------------------------------------------- moderation
  { name: 'appeal', group: 'moderation', description: 'Ask staff to review a punishment.', note: 'Appeal form' },
  { name: 'warn', group: 'moderation', description: 'Warn a member and save a case with strike points.', options: [opt('member', 'Member', true, 'The member to warn.'), opt('reason', 'Text', true, 'Why the member is warned. Staff see this text.')] },
  { name: 'timeout', group: 'moderation', description: 'Time out a member and save a case with strike points.', options: [opt('member', 'Member', true, 'The member to time out.'), opt('minutes', 'Integer', true, 'Minutes, from 1 to 40320.'), opt('reason', 'Text', true, 'Why the member is timed out.')] },
  { name: 'untimeout', group: 'moderation', description: 'Remove a member timeout and save a case.', options: [opt('member', 'Member', true, 'The member.'), opt('reason', 'Text', true, 'Why the timeout is removed.')] },
  { name: 'kick', group: 'moderation', description: 'Remove a member from the server.', options: [opt('member', 'Member', true, 'The member to remove.'), opt('reason', 'Text', true, 'Why the member is removed. It goes in the case and the log.')], note: 'Head admins only' },
  { name: 'ban', group: 'moderation', description: 'Ban a user from the server.', options: [opt('user', 'User', true, 'The user to ban.'), opt('reason', 'Text', true, 'Why the user is banned.')], note: 'Head admins only' },
  { name: 'unban', group: 'moderation', description: 'Remove a ban from a user ID.', options: [opt('user_id', 'Text', true, 'The user ID to unban.'), opt('reason', 'Text', true, 'Why the ban is removed.')], note: 'Head admins only' },
  { name: 'softban', group: 'moderation', description: 'Ban and unban a member at once to remove their messages.', options: [opt('member', 'Member', true, 'The member.'), opt('reason', 'Text', true, 'Why the member is softbanned.')], note: 'Head admins only' },
  { name: 'note', group: 'moderation', description: 'Write a staff note about a member. Notes give no points.', options: [opt('member', 'Member', true, 'The member.'), opt('text', 'Text', true, 'The note, from 3 to 1000 characters.')] },
  { name: 'case', group: 'moderation', description: 'Show one moderation case.', options: [opt('number', 'Integer', true, 'The case number, for example 12 for NSS-00012.')] },
  { name: 'cases', group: 'moderation', description: 'List moderation cases, newest first.', options: [opt('member', 'Member', false, 'Only cases for this member.'), opt('action', 'Choice', false, 'Only cases for this action.'), opt('page', 'Integer', false, 'The page of results, from 1 to 500.')] },
  { name: 'case-edit', group: 'moderation', description: 'Change the reason or the status of a case.', options: [opt('number', 'Integer', true, 'The case number.'), opt('field', 'Choice', true, 'reason or status.'), opt('value', 'Text', true, 'The new text, or active, expired or revoked.')], note: 'Staff only' },
  { name: 'strikes', group: 'moderation', description: 'Show your strike history, or the history of another member.', options: [opt('member', 'Member', false, 'Another member. Empty shows your own strikes.')] },
  { name: 'slowmode', group: 'moderation', description: 'Set the slowmode of a channel. 0 turns it off.', options: [opt('seconds', 'Integer', true, 'Seconds between messages, from 0 to 21600.'), opt('channel', 'Text channel', false, 'The channel. Empty uses the current channel.')], note: 'Channel tool' },
  { name: 'lock', group: 'moderation', description: 'Stop members from sending messages in a channel.', options: [opt('channel', 'Text channel', false, 'The channel. Empty uses the current channel.'), opt('reason', 'Text', false, 'Why the channel is locked.')], note: 'Channel tool' },
  { name: 'unlock', group: 'moderation', description: 'Let members send messages in a channel again.', options: [opt('channel', 'Text channel', false, 'The channel. Empty uses the current channel.'), opt('reason', 'Text', false, 'Why the channel is unlocked.')], note: 'Channel tool' },
  { name: 'moderation-reset', group: 'moderation', description: 'Delete cases and strike points. Bot owners only.', options: [opt('member', 'User', false, 'Reset only this member. Leave empty to reset the server.')], note: 'Bot owner only' },

  // ------------------------------------------------------------------ roles
  { name: 'roles', group: 'roles', description: 'Open the self-service role selection system.' },
  { name: 'myroles', group: 'roles', description: 'View your self-service roles.' },
  { name: 'rolepanel', group: 'roles', description: 'Publish or update the public role panel.', note: 'Staff only' },
  { name: 'rolesync', group: 'roles', description: 'Synchronize the configured self-service roles.', note: 'Staff only' },

  // -------------------------------------------------------------------- faq
  { name: 'faq users', group: 'faq', description: 'Open the public FAQ.' },
  { name: 'faq staff', group: 'faq', description: 'Open the staff FAQ.', note: 'Staff only' },
  { name: 'faq search', group: 'faq', description: 'Search the FAQ for a question.', options: [opt('query', 'Text', true, 'Words to look for.')] },
  { name: 'faq suggest', group: 'faq', description: 'Submit a suggestion for the FAQ.' },
  { name: 'faq panel users', group: 'faq', description: 'Publish or update the public FAQ panel.', note: 'Staff only' },
  { name: 'faq panel staff', group: 'faq', description: 'Publish or update the staff FAQ panel.', note: 'Staff only' },

  // -------------------------------------------------------------- staff guides
  { name: 'staff-guides', group: 'staff-guides', description: 'Open the staff guides for announcements, updates, leaks and staff systems.', note: 'Staff only' },
  { name: 'staff-guides-publish', group: 'staff-guides', description: 'Post the staff guides as public messages.', note: 'Staff only' },

  // -------------------------------------------------------------------- fun
  { name: 'eightball', group: 'fun', description: 'Ask the magic 8-ball a question.', options: [opt('question', 'Text', true, 'Your question.')] },
  { name: 'coinflip', group: 'fun', description: 'Flip a coin.' },
  { name: 'dice', group: 'fun', description: 'Roll one or more dice.', options: [opt('quantity', 'Integer', false, 'How many dice, from 1 to 20. Default 1.'), opt('sides', 'Integer', false, 'Sides per die, from 2 to 100. Default 6.')] },
  { name: 'choose', group: 'fun', description: 'Randomly choose from a list of options.', options: [opt('options', 'Text', true, 'The options, separated by commas.')] },
  { name: 'joke', group: 'fun', description: 'Get a joke from the built-in joke collection.', options: [opt('category', 'Choice', false, 'Limit the joke to one category.')] },
  { name: 'roast', group: 'fun', description: 'Give someone a playful roast.', options: [opt('member', 'Member', false, 'Who to roast.')] },
  { name: 'compliment', group: 'fun', description: 'Give someone a compliment.', options: [opt('member', 'Member', false, 'Who to compliment.')] },
  { name: 'fortune', group: 'fun', description: 'Receive a random fortune.' },
  { name: 'fact', group: 'fun', description: 'Search the web for an interesting fact.', options: [opt('topic', 'Text', false, 'The topic. Default is interesting science.')] },
  { name: 'quote', group: 'fun', description: 'Find an interesting quote.', options: [opt('topic', 'Text', false, 'The topic. Default is inspirational.')] },
  { name: 'riddle', group: 'fun', description: 'Get a riddle and reveal its answer privately.' },
  { name: 'gif', group: 'fun', description: 'Search for a GIF.', options: [opt('query', 'Text', true, 'What the GIF should show.')] },
  { name: 'meme', group: 'fun', description: 'Generate a meme using Imgflip.', options: [opt('top_text', 'Text', true, 'The text at the top.'), opt('bottom_text', 'Text', false, 'The text at the bottom.')] },
  { name: 'cat', group: 'fun', description: 'Get a random cat picture.' },
  { name: 'dog', group: 'fun', description: 'Get a random dog picture.' },
  { name: 'photo', group: 'fun', description: 'Search for a photograph.', options: [opt('query', 'Text', true, 'What the photo should show.')] },
  { name: 'trivia', group: 'fun', description: 'Play a multiple-choice trivia question.', options: [opt('difficulty', 'Choice', false, 'Limit the question to one difficulty.')] },
  { name: 'wyr', group: 'fun', description: 'Play Would You Rather with the server.' },
  { name: 'ship', group: 'fun', description: 'Check how well two people match.', options: [opt('first', 'Member', true, 'The first member.'), opt('second', 'Member', false, 'The second member. Empty pairs you with the first.')] },
  { name: 'rate', group: 'fun', description: 'Rate a person or a short piece of text.', options: [opt('member', 'Member', false, 'The member to rate.'), opt('text', 'Text', false, 'The text to rate.')] },
  { name: 'mock', group: 'fun', description: 'Repeat text in mixed capitals.', options: [opt('text', 'Text', true, 'The text to repeat.')] },
  { name: 'reverse', group: 'fun', description: 'Reverse a piece of text.', options: [opt('text', 'Text', true, 'The text to reverse.')] },
  { name: 'pickup', group: 'fun', description: 'Get a random pickup line.' },

  // ------------------------------------------------------------------- admin
  { name: 'about-us', group: 'admin', description: 'Publish or synchronize the official Next Step Studios About Us message.', note: 'Staff only' },
  { name: 'links', group: 'admin', description: 'View the official Next Step Studios links.', note: 'Staff only' },
  { name: 'versioning', group: 'admin', description: 'Publish or check the official NSS Versioning Standard.', note: 'Staff only' },
  { name: 'ping', group: 'admin', description: 'Check the response time of the bot.' },
  { name: 'restart', group: 'admin', description: 'Reload the bot extensions and synchronize commands.', note: 'Owner only' },
];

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
