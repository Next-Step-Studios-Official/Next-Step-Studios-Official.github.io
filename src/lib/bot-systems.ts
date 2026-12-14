/**
 * The bot systems, one entry per page in the Bot section.
 *
 * Everything here is read from the bot source: `bot/core/config/*.py` and the
 * cogs it loads. The numbers are the settings the studio ships with. Staff can
 * change a value in the config, so a page describes the shipped default, not a
 * promise about a live server.
 *
 * Wording rule: say what the code does, never that it has been verified in
 * public. Every page carries the same note about that.
 */

import type { CommandGroupId } from './commands';

export type BotSystemSection = {
  heading: string;
  body?: string[];
  /** Short lines, shown as a bullet list. */
  list?: string[];
  note?: string;
};

export type BotSystem = {
  id: string;
  name: string;
  /** One line, shown above the title. */
  eyebrow: string;
  /** The page lede. */
  summary: string;
  commandGroups: CommandGroupId[];
  sections: BotSystemSection[];
  /** The shipped settings worth knowing at a glance. */
  limits?: { label: string; value: string }[];
  /** Other pages that explain a part of this system. */
  related?: { href: string; label: string }[];
};

export const BOT_SYSTEMS: BotSystem[] = [
  // ------------------------------------------------------------------ tickets
  {
    id: 'tickets',
    name: 'Tickets',
    eyebrow: 'Support conversations',
    summary:
      'A ticket is a private channel between a member and staff. The bot creates the channel, keeps a record of it, and moves it through claim, waiting, closing and reopening.',
    commandGroups: ['tickets'],
    sections: [
      {
        heading: 'The nine ticket types',
        body: [
          'The panel offers one list of types. Each type has its own counter, so the first support ticket and the first partnership ticket can both be number 1.',
        ],
        list: [
          'Support',
          'General Inquiry',
          'Partnerships and Business Inquiries',
          'Report a Member / Staff',
          'Report a Server Issue',
          'Game or Project Support',
          'Staff Applications and Questions',
          'Punishment Appeal',
          'Giveaway Prize',
        ],
        note: 'Channel names follow the type, for example support-001 or appeal-001.',
      },
      {
        heading: 'How a member opens one',
        body: [
          'Staff post the panel once with /ticket-panel. A member picks a type from the list on that panel. /create with a type does the same job from the command bar.',
          'The bot creates the channel, adds the member, gives access to the staff roles, and posts the ticket controls in the channel. A member who has lost the ticket access role can still reach tickets already open, but cannot make a new one until staff restore the role.',
        ],
      },
      {
        heading: 'Claim and waiting',
        body: [
          '/ticket-claim puts a staff name on the ticket, so two people do not answer the same question. /ticket-unclaim removes it again.',
          '/ticket-waiting starts a 24 hour deadline for the creator. If the creator answers before the deadline, the bot cancels the deadline. If the creator does not answer, the bot closes the ticket and says why.',
        ],
      },
      {
        heading: 'Closing, reopening and transcripts',
        body: [
          '/ticket-close asks for closure and leaves a 24 hour window. /ticket-close-now closes a ticket at once. /ticket force-close handles a ticket that is stuck and needs a written reason and a confirmation.',
          'A closed ticket is kept for 30 days and then deleted. /ticket-reopen brings it back and restores access for the creator, staff and the person who claimed it.',
          '/ticket-transcript writes a plain text transcript of the channel. The setting exists and the command is in the source; the studio has not confirmed the output end to end.',
        ],
      },
      {
        heading: 'Escalation',
        body: [
          '/escalate moves a ticket to a review team and moves the channel to that team category. The staff member who claimed it is asked whether to stay assigned.',
        ],
        list: ['Owner Review', 'Technical Escalation', 'Management Review'],
      },
      {
        heading: 'Feedback after a ticket',
        body: [
          'When a ticket closes, the bot can ask the creator for a rating from 1 to 5 stars with an optional comment. The rating goes to the feedback log with the ticket number.',
        ],
      },
    ],
    limits: [
      { label: 'Creator reply window', value: '24 hours, when staff start it' },
      { label: 'Close request grace period', value: '24 hours' },
      { label: 'Closed ticket kept for', value: '30 days' },
      { label: 'Counter', value: 'One per ticket type' },
      { label: 'Feedback rating', value: '1 to 5 stars, comment up to 1000 characters' },
    ],
    related: [
      { href: '/appeals', label: 'Appeals' },
      { href: '/commands#group-tickets', label: 'Ticket commands' },
    ],
  },

  // -------------------------------------------------------------- suggestions
  {
    id: 'suggestions',
    name: 'Suggestions',
    eyebrow: 'Ideas from members',
    summary:
      'A member sends an idea with /suggest. The bot posts it, lets the server vote, and gives staff a way to change its status and keep the record tidy.',
    commandGroups: ['suggestions'],
    sections: [
      {
        heading: 'Sending a suggestion',
        body: [
          '/suggest opens a form. The title, the description and the category are required. A member can also choose to stay anonymous: the public post then hides the name and never shows a user ID. Staff can still see who sent it, so a reply is possible.',
        ],
        list: [
          'Game Idea',
          'Game Feature',
          'Game Improvement',
          'Server Feature',
          'Server Improvement',
          'Bug Report',
          'Balance Change',
          'Quality of Life',
          'Other',
        ],
        note: 'Title up to 100 characters, description up to 4000 characters.',
      },
      {
        heading: 'Voting',
        body: [
          'Each posted suggestion carries an up vote and a down vote. A member has one vote per suggestion and can change it or remove it. Votes are counted on the post, so the server can see what people want.',
        ],
      },
      {
        heading: 'What staff can do',
        body: [
          '/suggestion-search finds a suggestion by words in the title or the description. /suggestion-status moves it to a new status, with an optional reason. A reason is required when a suggestion is declined, and staff choose whether the server sees it.',
          '/suggestion-cleanup removes records for good. Only a bot owner can run it.',
        ],
        list: [
          'Pending',
          'Under Review',
          'Accepted',
          'In Progress',
          'Implemented',
          'Declined',
          'Duplicate',
          'Withdrawn',
        ],
        note: 'Implemented, Declined, Duplicate and Withdrawn are final. The bot does not stop later edits to the reason, so a mistake can be corrected.',
      },
    ],
    limits: [
      { label: 'Title', value: 'Up to 100 characters' },
      { label: 'Description', value: 'Up to 4000 characters' },
      { label: 'Votes per member per suggestion', value: 'One' },
      { label: 'Anonymous by default', value: 'No' },
    ],
    related: [{ href: '/commands#group-suggestions', label: 'Suggestion commands' }],
  },

  // ------------------------------------------------------------- applications
  {
    id: 'applications',
    name: 'Applications',
    eyebrow: 'Joining the team',
    summary:
      'The applications system runs a form, a private review, interview slots and an audit trail. Four application types are defined in the source.',
    commandGroups: ['applications'],
    sections: [
      {
        heading: 'The four types',
        body: ['Each type has its own 16 questions, its own review channel and its own cooldown.'],
        list: [
          'Staff Applications: moderation and member support',
          'Developer Applications: code, art, modelling or design work on studio projects',
          'Event Team Applications: planning and hosting community events',
          'Creator And Media Applications: video, graphics and promotional work',
        ],
        note: 'Developer, Event Team and Creator And Media applications have a 7 day cooldown. Staff applications have none.',
      },
      {
        heading: 'What the questions cover',
        body: [
          'Every form starts with an age range and a time zone, so staff can plan interviews. The rest asks about motivation, the work itself, and how the person would act in a hard situation, such as a rule break by a friend or a disagreement inside the team.',
          'Answers are stored as application records. The bot does not decide anything; staff read the answers and choose an outcome.',
        ],
      },
      {
        heading: 'Review and interviews',
        body: [
          'The panel command publishes a post with a button that opens the form. Finished applications go to the review channel with buttons for the decision, so a decision is always made by a named staff member.',
          'Interviews run on slots. A member submits availability, staff publish a slot, and the member confirms it. Each of those steps has its own command.',
        ],
      },
      {
        heading: 'Records and clean-up',
        body: [
          '/status lets a member check their own application in private. /list and /audit are for staff.',
          '/cleanup and /reset remove records, but only after an owner confirms in the panel. Neither command acts on its own.',
        ],
      },
    ],
    limits: [
      { label: 'Questions per form', value: '16' },
      { label: 'Application types', value: '4' },
      { label: 'Cooldown after a form', value: '7 days for three types, none for Staff' },
      { label: 'Decision buttons', value: 'Accept, reject, hold, request interview' },
    ],
    related: [
      { href: '/bot/staff-profiles', label: 'Staff profiles' },
      { href: '/commands#group-applications', label: 'Application commands' },
    ],
  },

  // ----------------------------------------------------------- staff profiles
  {
    id: 'staff-profiles',
    name: 'Staff profiles',
    eyebrow: 'Who does what',
    summary:
      'A staff profile is a short page about a staff member: their time zone, their role, their hours and what they look after. The bot stores it and can post it in the staff channel.',
    commandGroups: ['staff-profiles'],
    sections: [
      {
        heading: 'How a staff member fills one in',
        body: [
          '/staff-profile opens a panel with four buttons: create or update, view, post and delete. The form is split over several pages because Discord allows only five fields at a time.',
          'When the profile is saved, the staff member can post it to the staff profiles channel for everyone to read. /staff-profile-delete removes it.',
        ],
      },
      {
        heading: 'What a profile holds',
        body: ['Five fields are required and the other eight are optional.'],
        list: [
          'Time zone, pronouns, positions and working hours: required',
          'About me: required, up to 3000 characters',
          'Skills, responsibilities and contact preferences: optional',
          'Reviewable application types and notification preferences: optional',
          'An extra section with your own title and text: optional',
          'A colour for the profile card: optional',
        ],
      },
      {
        heading: 'Leave status',
        body: [
          'A profile shows whether the person is on leave. The bot reads that from the leave of absence system, so a staff member does not have to edit their profile when they go away.',
        ],
      },
    ],
    limits: [
      { label: 'Fields', value: '13, of which 5 are required' },
      { label: 'About me', value: 'Up to 3000 characters' },
      { label: 'Fields per form page', value: '5, the Discord limit' },
      { label: 'Who can use it', value: 'Staff roles and the panel access role' },
    ],
    related: [
      { href: '/bot/loa', label: 'Leave of absence' },
      { href: '/commands#group-staff-profiles', label: 'Profile commands' },
    ],
  },

  // --------------------------------------------------------------------- loa
  {
    id: 'loa',
    name: 'Leave of absence',
    eyebrow: 'Staff time away',
    summary:
      'A staff member asks for time away. A reviewer approves or denies it, and the bot keeps the record and the leave role.',
    commandGroups: ['loa'],
    sections: [
      {
        heading: 'Asking for leave',
        body: [
          '/loa panel posts the request panel. The form asks for a start date, an end date and a reason. The reason is required. Start and end dates are required too.',
          'The studio treats the leave of absence system as unfinished. It runs, but the studio describes it as not good enough yet, so do not expect a smooth flow.',
        ],
        note: 'The command group in the source holds four commands: my, panel, status and export. Approving and denying happen through buttons on the request, not through extra slash commands.',
      },
      {
        heading: 'Review',
        body: [
          'A request goes to the review channel. Reviewers approve or deny it with buttons, and the person who asked is told the outcome. A reviewer cannot approve their own request.',
          'An approved request adds the leave role and records the dates. When the leave ends, the role goes away again. Ending leave early is possible, and an extension can be asked for.',
        ],
      },
      {
        heading: 'Records',
        body: [
          '/loa my shows your recent requests. /loa status shows one request. /loa export writes the records to a CSV file for staff.',
        ],
      },
    ],
    limits: [
      { label: 'Shortest leave', value: '2 calendar days' },
      { label: 'Longest leave', value: '14 calendar days' },
      { label: 'Reason', value: 'Required, up to 1000 characters' },
      { label: 'Self approval', value: 'Not allowed' },
    ],
    related: [
      { href: '/bot/staff-profiles', label: 'Staff profiles' },
      { href: '/commands#group-loa', label: 'Leave commands' },
    ],
  },

  // --------------------------------------------------------------- giveaways
  {
    id: 'giveaways',
    name: 'Giveaways',
    eyebrow: 'Prizes and winners',
    summary:
      'Staff create a giveaway in one channel. Members enter and leave with buttons. The bot picks winners when the time runs out, and it keeps the prize pictures away from the public message.',
    commandGroups: ['giveaways'],
    sections: [
      {
        heading: 'Creating one',
        body: [
          '/giveaway create opens a form in the giveaway channel. It asks for the prize, a duration, the number of winners and an optional description. An optional message for the winners can be written in the same form.',
          'The bot posts the giveaway with two buttons: Enter Giveaway and Leave Giveaway. The post shows the host, the number of entries and the end time.',
        ],
      },
      {
        heading: 'The one entry rule',
        body: [
          'A member can be in only one active giveaway at a time. This is the rule the bot enforces, and it is stricter than the server rule, which allows one entry per giveaway.',
          'When a member presses Enter on a second giveaway, the bot sends a private message that names the giveaway they are already in. Two buttons follow: Yes, Move Me, and No, Keep My Entry. If the private message cannot be sent, the bot says so on the giveaway post instead, and the member can still use the buttons there.',
          'The host cannot enter their own giveaway, bots cannot enter, and a member cannot enter the same giveaway twice. A member can leave a giveaway after a confirmation, and can enter again while it is still running.',
        ],
        note: 'Every one of these rules is a setting in the giveaway config. Staff can change them, so a server may behave differently.',
      },
      {
        heading: 'Entries and withdrawals',
        body: [
          'Entering and leaving use the buttons on the giveaway message. There is no slash command for either, so a member never needs to find a command name.',
          'Withdrawing asks for confirmation first. Leaving frees the member to join another giveaway.',
        ],
      },
      {
        heading: 'Winners and claims',
        body: [
          'When the giveaway ends, the bot disables the entry button, picks the winners at random, posts them as a reply to the giveaway, and sends each winner a private message.',
          'A winner has 48 hours to claim. Staff confirm the claim with /giveaway claim. If a winner does not claim, the bot can reroll that position, and only unclaimed positions are replaced. /giveaway reroll can also be run by hand.',
          '/giveaway end finishes a giveaway early. /giveaway cancel stops it with no winner. /giveaway list and /giveaway info show what is running.',
        ],
      },
      {
        heading: 'Prize pictures',
        body: [
          'Pictures are private. /giveaway attach stores up to five files with a giveaway, and they never appear on the giveaway message. Only the staff member who created the giveaway can attach or view them, unless the person is a bot owner.',
          'A winner ticket has a Send pictures button, so staff can give the winner the files without showing them to the whole server.',
          '/giveaway settings edits the text that other staff see when they ask for pictures of a giveaway they did not create.',
        ],
        note: 'Files are deleted 7 days after they are stored, to save space. The bot checks about every 6 hours.',
      },
      {
        heading: 'Prize types',
        body: [
          'Two prize types are supported: in game and other. Physical prizes are planned but the setting is off, and the bot says so instead of accepting one.',
          'Staff handle prize delivery in private, through a ticket. The ticket the bot opens says which prize was won and which giveaway it came from.',
        ],
      },
    ],
    limits: [
      { label: 'Active entry per member', value: 'One giveaway at a time' },
      { label: 'Winners per giveaway', value: '1 to 3' },
      { label: 'Duration', value: '60 seconds to 30 days' },
      { label: 'Claim window', value: '48 hours' },
      { label: 'Pictures per giveaway', value: '5' },
      { label: 'Picture size', value: '10 MB each, 25 MB in total' },
      { label: 'Picture formats', value: 'png, jpg, jpeg, webp, gif, mp4, mov' },
      { label: 'Pictures kept for', value: '7 days' },
      { label: 'Prize length', value: 'Up to 200 characters' },
    ],
    related: [
      { href: '/bot/rules', label: 'Server rules' },
      { href: '/commands#group-giveaways', label: 'Giveaway commands' },
    ],
  },

  // ---------------------------------------------------------------- counting
  {
    id: 'counting',
    name: 'Counting',
    eyebrow: 'The counting channel',
    summary:
      'Members count upward together. The bot checks each number, keeps the count, and pays coins at round numbers.',
    commandGroups: ['counting'],
    sections: [
      {
        heading: 'Setting it up',
        body: [
          '/counting-setup opens a panel that only selected staff can see. The panel starts counting in the channel it runs in, and sets the mode.',
        ],
        list: [
          'Numbers: the next member types the next number',
          'Math questions: the bot asks a small sum, and the answer is the next number',
        ],
      },
      {
        heading: 'The rules in the channel',
        body: [
          'One member cannot count twice in a row. A wrong number does not move the count; the bot says what the count still is and removes its own note after 8 seconds.',
          'Two wrong numbers in a row reset the count. A wrong number is forgiven after 10 minutes, so an old slip does not count against the next one.',
        ],
      },
      {
        heading: 'Coins',
        body: [
          'Every 100th number pays coins to the member who typed it, and the bot says so in the channel. The reward is 25 coins by default.',
        ],
      },
    ],
    limits: [
      { label: 'Modes', value: 'Numbers and math questions' },
      { label: 'Wrong note removed after', value: '8 seconds' },
      { label: 'Forgiveness window', value: '10 minutes' },
      { label: 'Reward', value: '25 coins every 100 numbers' },
      { label: 'Start number', value: '0' },
    ],
    related: [
      { href: '/bot/economy', label: 'Economy' },
      { href: '/commands#group-counting', label: 'Counting command' },
    ],
  },

  // ----------------------------------------------------------------- economy
  {
    id: 'economy',
    name: 'Economy',
    eyebrow: 'Coins',
    summary:
      'Members earn coins by chatting and with a daily claim. They can send coins to each other and buy items from a small shop.',
    commandGroups: ['economy'],
    sections: [
      {
        heading: 'Earning coins',
        body: [
          'A normal chat message pays 3 to 6 coins, at most once a minute. Messages that start with a command prefix, or are shorter than three characters, pay nothing.',
          '/daily pays 100 coins, once every 24 hours. The bot says when the next claim is ready.',
        ],
      },
      {
        heading: 'Sending coins',
        body: [
          '/pay sends coins to another member. The smallest amount is 1 coin and the largest is 1,000,000. The bot refuses if the sender does not have that many.',
        ],
      },
      {
        heading: 'The shop',
        body: [
          '/shop lists the items for sale. /buy with the item name buys one. Each member can own each item once, and a purchase adds the role the item gives.',
          'The item price and stock live in the economy config. The role does not: staff attach one with /shop-set-role, and it is stored in the economy database.',
        ],
        list: [
          'Custom Color Role: 2500 coins',
          'Pronoun Role: 1000 coins',
          'Supporter Role: 5000 coins, 25 in stock',
        ],
        note: 'An item with no role attached can still be bought, but it gives no role. The shop marks it as having no role attached yet.',
      },
      {
        heading: 'Records and staff tools',
        body: [
          '/balance shows your coins, or the coins of another member. /inventory shows what you own. /leaderboard shows the top ten.',
          '/economy-admin adds coins to a member or removes them. It is the only way to correct a balance by hand.',
        ],
      },
    ],
    limits: [
      { label: 'Starting balance', value: '0 coins' },
      { label: 'Chat reward', value: '3 to 6 coins, once a minute' },
      { label: 'Daily reward', value: '100 coins every 24 hours' },
      { label: 'Payment range', value: '1 to 1,000,000 coins' },
      { label: 'Leaderboard', value: 'Top 10' },
    ],
    related: [
      { href: '/bot/counting', label: 'Counting rewards' },
      { href: '/commands#group-economy', label: 'Economy commands' },
    ],
  },

  // ---------------------------------------------------------------- leveling
  {
    id: 'leveling',
    name: 'Leveling',
    eyebrow: 'Chat XP',
    summary:
      'Members earn experience by talking. The bot gives a level at each threshold, announces the level up, and can hand out a role at set levels.',
    commandGroups: ['leveling'],
    sections: [
      {
        heading: 'How XP is earned',
        body: [
          'A normal message gives 15 to 25 XP, at most once a minute per member. Bot messages and webhook messages never give XP, and commands give none either.',
          'The bot can ignore chosen channels and can run with XP switched off, which is how the studio tests the numbers without changing real data.',
        ],
      },
      {
        heading: 'Levels and roles',
        body: [
          'Each new level is announced in the channel where it was earned, or in one fixed channel if staff set one. The message shows the new level and the XP the next level needs.',
          'A level can give a role. The level to role map is a setting in the leveling config file. Roles can stack, or each new role can replace the last one.',
        ],
      },
      {
        heading: 'Commands',
        body: [
          '/rank shows XP and level for you or another member. /level-leaderboard shows the top members, ten by default.',
          '/level-admin add, /level-admin remove and /level-admin reset change XP by hand. Reset with no member clears everyone who has XP or a level role.',
        ],
      },
    ],
    limits: [
      { label: 'XP per message', value: '15 to 25' },
      { label: 'Cooldown', value: '60 seconds per member' },
      { label: 'Leaderboard', value: 'Top 10, up to 25' },
      { label: 'Level roles', value: 'Set in config/leveling.json' },
    ],
    related: [{ href: '/commands#group-leveling', label: 'Leveling commands' }],
  },

  // ------------------------------------------------------------------- polls
  {
    id: 'polls',
    name: 'Polls',
    eyebrow: 'Asking the server',
    summary:
      'Staff build a poll in Discord: a question, two to ten choices, a vote style and a close time.',
    commandGroups: ['polls'],
    sections: [
      {
        heading: 'Building a poll',
        body: [
          '/polls-setup sets the polls channel and posts the panel. The panel opens a builder. Staff write the question, add the choices, choose the vote style and set when the poll closes.',
        ],
        list: [
          'One choice, names shown',
          'More than one choice, names shown',
          'One choice, anonymous',
          'More than one choice, anonymous',
        ],
      },
      {
        heading: 'Rules the builder enforces',
        body: [
          'A question can be up to 250 characters and a choice up to 100. There must be at least 2 choices and no more than 10. A poll can close up to 168 hours, or 7 days, after it is posted.',
          'An anonymous poll hides the names. A closed poll does not take new votes, and the bot says so.',
        ],
      },
    ],
    limits: [
      { label: 'Choices', value: '2 to 10' },
      { label: 'Question', value: 'Up to 250 characters' },
      { label: 'Choice text', value: 'Up to 100 characters' },
      { label: 'Close time', value: 'Up to 168 hours' },
    ],
    related: [{ href: '/commands#group-polls', label: 'Polls command' }],
  },

  // ----------------------------------------------------------------- welcome
  {
    id: 'welcome',
    name: 'Welcome and onboarding',
    eyebrow: 'Joining the server',
    summary:
      'The bot greets new members, says goodbye when a member leaves, and runs a short onboarding list with a button for each step.',
    commandGroups: ['welcome'],
    sections: [
      {
        heading: 'Welcome and goodbye',
        body: [
          'A new member gets a message and an embed: the server name, a mention, the member count and the join time. A GIF can be included. Bot accounts are ignored.',
          'A member who leaves gets a goodbye message with the same care. Neither message mentions everyone or a role.',
        ],
      },
      {
        heading: 'Onboarding',
        body: [
          '/onboarding starts or continues the steps. Each step is a button the member presses when it is done, and the progress is saved, so a restart does not lose it.',
        ],
        list: ['Read the rules', 'Check the channels', 'Say hello'],
        note: 'A member can finish a step in any order. A completion message is sent when every required step is done.',
      },
      {
        heading: 'Staff tools',
        body: [
          '/welcome-setup sets the welcome channel, the goodbye channel, the onboarding channel, the member role and the completion role. /welcome-show prints the current setup. /welcome-test shows the welcome message without posting it to the channel.',
          '/onboarding-start restarts onboarding for one member, /onboarding-reset clears their progress, and /onboarding-status shows where they are.',
        ],
      },
    ],
    limits: [
      { label: 'Onboarding steps', value: '3, each required' },
      { label: 'Progress', value: 'Saved across restarts' },
      { label: 'Expiry', value: 'None by default' },
      { label: 'Bot accounts', value: 'Ignored' },
    ],
    related: [{ href: '/commands#group-welcome', label: 'Welcome commands' }],
  },

  // ----------------------------------------------------------- announcements
  {
    id: 'announcements',
    name: 'Announcements',
    eyebrow: 'News for everyone',
    summary:
      'Staff write an announcement in a private panel, check the preview, and publish it to a channel as plain text, an embed, or both.',
    commandGroups: ['announcements'],
    sections: [
      {
        heading: 'Writing one',
        body: [
          '/announce opens a private setup panel. Staff choose the destination channel and the format, then fill in the message and the optional embed fields.',
        ],
        list: [
          'Message text: required',
          'Title, colour, footer and author: optional',
          'Author icon, thumbnail, image and timestamp: optional',
          'Channel: any text channel the bot can post in',
        ],
      },
      {
        heading: 'Colour',
        body: [
          'An embed colour can be picked from 25 presets, such as Purple, Cyan or Gold, or typed as a hex code. Preset names are not case sensitive.',
        ],
      },
      {
        heading: 'Preview and publish',
        body: [
          'Every announcement is shown as a private preview before it goes out. Publishing asks for confirmation, and the bot refuses to publish the same draft twice.',
          'A draft is kept as a JSON file while it is being written. It is removed after publication or cancellation, and kept if the panel times out, so a long announcement is not lost.',
        ],
      },
      {
        heading: 'Format guidance',
        body: [
          'The studio keeps a short guide for the shape of an announcement: a clear title, one sentence on what happened, the details, and what the reader should do next. It is published in the server and on this website.',
        ],
      },
    ],
    limits: [
      { label: 'Formats', value: 'Plain text, embed, or both' },
      { label: 'Colour presets', value: '25, plus custom hex' },
      { label: 'Command cooldown', value: '5 seconds' },
      { label: 'Preview timeout', value: '3 minutes' },
      { label: 'Drafts', value: 'Saved as JSON files until published or cancelled' },
    ],
    related: [
      { href: '/guides/announcements', label: 'Announcements guide' },
      { href: '/commands#group-announcements', label: 'Announcement command' },
    ],
  },

  // ------------------------------------------------------------------- rules
  {
    id: 'rules',
    name: 'Rules',
    eyebrow: 'The server rules',
    summary:
      'The rules live in one config file. One command publishes them as a paged embed that staff can update without retyping anything.',
    commandGroups: ['rules'],
    sections: [
      {
        heading: 'What is published',
        body: [
          '/rules posts the rules to the rules channel as an embed with pages. Each page holds one rule and a short explanation of what it means in practice.',
        ],
        list: [
          'Respect and community vibe',
          'Age requirement and Discord terms: 13 and over',
          'Keep content safe and appropriate',
          'Giveaways and prize claims',
          'Fan art, media and AI-generated content',
          'No unsolicited self-promotion or DMs',
          'Stay on topic and prevent spam',
          'Voice channels: a future policy, marked as such',
          'Respect moderation and enforcement',
        ],
      },
      {
        heading: 'Paging',
        body: [
          'A set of buttons moves between pages: First, Previous, Next and Last. The footer shows the page number. The buttons work until the message is deleted, and they belong to everyone who can see the channel.',
        ],
      },
      {
        heading: 'Updates',
        body: [
          'Running /rules again updates the message it published last time rather than posting a second copy. Messages the bot published before and no longer needs are removed. The bot marks its own posts so it never touches anything else.',
          'The rules are not published automatically at startup. A staff member runs the command when there is a change to publish.',
        ],
      },
    ],
    limits: [
      { label: 'Rule pages', value: '9' },
      { label: 'Navigation', value: 'First, Previous, Next, Last' },
      { label: 'Automatic publish', value: 'Off' },
      { label: 'Repeat runs', value: 'Update the existing message' },
    ],
    related: [
      { href: '/policies/bot/community-guidelines', label: 'Community guidelines' },
      { href: '/commands#group-rules', label: 'Rules command' },
    ],
  },

  // ------------------------------------------------------------------- purge
  {
    id: 'purge',
    name: 'Purge',
    eyebrow: 'Cleaning a channel',
    summary:
      'One command removes messages in a channel, narrowed by filters, always with a reason that goes into the log.',
    commandGroups: ['purge'],
    sections: [
      {
        heading: 'Filters',
        body: ['/purge narrows the work with any of these, and they can be combined.'],
        list: [
          'User: only their messages',
          'Role: only members with that role',
          'Member type: humans or bots',
          'Content: messages with links, or with files',
          'Dates: before or after a day, written as YYYY-MM-DD',
          'Limit: how many messages to inspect, up to 1000',
          'Pinned messages: kept unless staff ask for them to go',
        ],
      },
      {
        heading: 'The reason',
        body: [
          'A reason is required and must be 3 to 300 characters. The bot writes a log entry with the reason, the filters used and how many messages went, so a clean-up can be explained later.',
        ],
      },
      {
        heading: 'Older messages',
        body: [
          'Discord deletes recent messages in bulk. Older messages have to be removed one at a time, and the studio describes the current behaviour here as odd, so treat the result as something to check rather than a number to trust.',
        ],
      },
    ],
    limits: [
      { label: 'Message limit', value: '1 to 1000 per run' },
      { label: 'Reason', value: 'Required, 3 to 300 characters' },
      { label: 'Pinned messages', value: 'Kept by default' },
      { label: 'Log', value: 'Every run, in the ticket log channel' },
    ],
    related: [
      { href: '/moderation', label: 'Moderation' },
      { href: '/commands#group-purge', label: 'Purge command' },
    ],
  },

  // ----------------------------------------------------------- staff guides
  {
    id: 'staff-guides',
    name: 'Staff guides',
    eyebrow: 'How staff write things',
    summary:
      'Three short guides for staff: announcements, development updates and leaks. Each one exists as text in the bot and as a page on this website.',
    commandGroups: ['staff-guides'],
    sections: [
      {
        heading: 'In Discord',
        body: [
          '/staff-guides opens a panel with a button for each guide. A staff member reads the guide without leaving Discord.',
          '/staff-guides-publish posts the three guides as public messages in the staff information channel, each with a button that links to the full page here.',
        ],
      },
      {
        heading: 'The three guides',
        body: ['The same text appears in both places, so Discord and the website never disagree.'],
        list: [
          'Announcements: what belongs in an announcement and the shape to use',
          'Dev updates: how to show progress between releases, with a build number',
          'Leaks: what the community may see early, and what must stay private',
        ],
        note: 'The bot needs the staff information channel ID in its config before publish can work. With no channel set, it replies with an error instead of failing quietly.',
      },
    ],
    limits: [
      { label: 'Guides', value: '3' },
      { label: 'Publish target', value: 'One staff information channel' },
      { label: 'Links', value: 'The three guide pages on this site' },
    ],
    related: [
      { href: '/guides/announcements', label: 'Announcements guide' },
      { href: '/guides/dev-updates', label: 'Dev updates guide' },
      { href: '/guides/leaks', label: 'Leaks guide' },
    ],
  },
];

export const botSystemPath = (system: BotSystem): string => `/bot/${system.id}`;

export const BOT_SECTION_NOTE =
  'These pages describe what the bot code does. A setting can change, and a feature that exists in the code is not a promise about a live server.';
