/**
 * Moderation settings, generated from bot/core/config/moderation.py.
 *
 * `tools/sync_website.py` in the bot repository reads the config and writes
 * `src/data/bot/moderation.json`. The points, limits and appeal questions
 * come from that file. The plain-language effect, follow-up and order text
 * stays here.
 *
 * The values are the shipped defaults. Staff can change them, so a server
 * may use different numbers.
 */

import moderationData from '../data/bot/moderation.json';

type GeneratedModeration = {
  actionPoints: Record<string, number>;
  limits: {
    timeoutAt: number;
    timeoutMinutes: number;
    banAt: number;
    reasonMinLength: number;
    reasonMaxLength: number;
    timeoutMinMinutes: number;
    timeoutMaxMinutes: number;
    duplicateWindowSeconds: number;
    casePrefix: string;
    caseDigits: number;
    caseStatuses: string[];
    historyPageSize: number;
    strikeDecayEnabled: boolean;
    strikeDecayDays: number;
    autoTimeoutEnabled: boolean;
    autoBanEnabled: boolean;
  };
  appealQuestions: {
    key: string;
    label: string;
    hint: string;
    maxLength: number;
    required: boolean;
  }[];
};

const moderation = moderationData as GeneratedModeration;
const limits = moderation.limits;

export type ModerationAction = {
  /** The command as typed in Discord. */
  command: string;
  /** What the action does to the member. */
  effect: string;
  /** Strike points the action adds. */
  points: number;
  /** Who may run it. */
  who: 'Staff' | 'Head admins';
  /** What the member gets, when the bot acts. */
  followUp?: string;
};

const ACTION_TEXT: (Omit<ModerationAction, 'points'> & { key: string })[] = [
  {
    key: 'warn',
    command: '/warn',
    effect: 'Records a warning. Nothing changes for the member in the server.',
    who: 'Staff',
    followUp: 'Private message with the reason, the case number and the appeal link.',
  },
  {
    key: 'timeout',
    command: '/timeout',
    effect: 'Stops the member from sending messages for a set number of minutes.',
    who: 'Staff',
    followUp: 'Private message with the reason, the case number and the appeal link.',
  },
  {
    key: 'untimeout',
    command: '/untimeout',
    effect: 'Lifts an active timeout. No points are added.',
    who: 'Staff',
    followUp: 'A case is saved so the lift is on record.',
  },
  {
    key: 'kick',
    command: '/kick',
    effect: 'Removes the member from the server. They can join again.',
    who: 'Head admins',
    followUp: 'Private message with the reason, the case number and the appeal link.',
  },
  {
    key: 'ban',
    command: '/ban',
    effect: 'Removes the member and blocks them from returning.',
    who: 'Head admins',
    followUp: 'Private message with the reason, the case number and the appeal link.',
  },
  {
    key: 'softban',
    command: '/softban',
    effect: 'Bans and unbans at once, which removes the recent messages of the member.',
    who: 'Head admins',
    followUp: 'Private message with the reason, the case number and the appeal link.',
  },
  {
    key: 'unban',
    command: '/unban',
    effect: 'Lifts a ban for a user ID. No points are added.',
    who: 'Head admins',
    followUp: 'A case is saved so the lift is on record.',
  },
  {
    key: 'note',
    command: '/note',
    effect: 'Writes a staff note about a member. The member is not told.',
    who: 'Staff',
    followUp: 'A case is saved. Notes add no points.',
  },
];

export const MODERATION_ACTIONS: ModerationAction[] = ACTION_TEXT.map(
  ({ key, ...action }) => ({
    ...action,
    points: moderation.actionPoints[key] ?? 0,
  }),
);

export const MODERATION_STEPS = [
  {
    title: 'A staff member runs the command',
    body: 'The bot checks the role of the staff member and checks the reason. A reason must be 3 to 500 characters. It refuses if the target has a higher role than the bot, is a bot owner, or is the bot itself.',
  },
  {
    title: 'The bot acts and saves a case',
    body: 'The action runs in Discord and a case is written with a number such as NSS-00012. The case holds the action, the reason, the staff member, the member and the time.',
  },
  {
    title: 'The points are added',
    body: 'The case adds strike points to the member. The bot adds up every point on the member, then checks the automatic limits.',
  },
  {
    title: 'The member is told',
    body: 'For a warn, timeout, kick, ban or softban, the member gets a private message with the reason, the case number and the appeal link. If the message cannot be delivered, the case is still saved.',
  },
  {
    title: 'The log is written',
    body: 'Every action is written to the moderation log channel, including actions the bot takes by itself.',
  },
];

export const STRIKE_LIMITS = {
  timeoutAt: limits.timeoutAt,
  timeoutMinutes: limits.timeoutMinutes,
  banAt: limits.banAt,
};

const minuteWord = limits.timeoutMinMinutes === 1 ? 'minute' : 'minutes';
const days = Math.round(limits.timeoutMaxMinutes / 1440);
const timeoutHours = Math.round(limits.timeoutMinutes / 60);
const exampleCase = `${limits.casePrefix}-${'1'.padStart(limits.caseDigits, '0')}`;

export const MODERATION_LIMITS: { label: string; value: string }[] = [
  {
    label: 'Reason length',
    value: `${limits.reasonMinLength} to ${limits.reasonMaxLength} characters`,
  },
  {
    label: 'Timeout range',
    value: `${limits.timeoutMinMinutes} ${minuteWord} to ${limits.timeoutMaxMinutes} minutes (${days} days)`,
  },
  {
    label: 'Duplicate window',
    value: `${limits.duplicateWindowSeconds} seconds, to stop a double click`,
  },
  {
    label: 'Case numbers',
    value: `${exampleCase} and up, ${limits.caseDigits} digits`,
  },
  { label: 'Case statuses', value: limits.caseStatuses.join(', ') },
  {
    label: 'Automatic timeout',
    value: limits.autoTimeoutEnabled
      ? `At ${limits.timeoutAt} points, for ${limits.timeoutMinutes} minutes (${timeoutHours} hours)`
      : 'Off: the automatic timeout is turned off',
  },
  {
    label: 'Automatic ban',
    value: limits.autoBanEnabled
      ? `At ${limits.banAt} points`
      : 'Off: the automatic ban is turned off',
  },
  {
    label: 'Points expire',
    value: limits.strikeDecayEnabled
      ? `After ${limits.strikeDecayDays} days. A bot owner can delete cases and points with /moderation-reset.`
      : 'Never by default: decay is off and points count forever. A bot owner can delete cases and points with /moderation-reset.',
  },
  {
    label: 'Strike history page',
    value: `${limits.historyPageSize} cases per page`,
  },
];

/**
 * The appeal form questions, generated from APPEAL_FORM_QUESTIONS in the
 * moderation config. The labels, hints and lengths are the ones the bot shows.
 */
export const APPEAL_QUESTIONS: {
  key: string;
  label: string;
  hint: string;
  maxLength: number;
  required: boolean;
}[] = moderation.appealQuestions.map((question) => ({
  key: question.key,
  label: question.label,
  hint: question.hint,
  maxLength: question.maxLength,
  required: question.required,
}));
