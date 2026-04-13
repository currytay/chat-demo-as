/**
 * The set of chats that exist within the current poll/society investigation.
 * In the real product these would be persisted server-side and scoped per
 * simulation. For the prototype we just declare them statically.
 */

export type ChatType = 'main' | 'persona';

export type ChatSummary = {
  id: string;
  type: ChatType;
  /** Title shown in the breadcrumb and history popover. */
  title: string;
  /** Optional secondary label, e.g. the originating poll for a persona chat. */
  subtitle?: string;
  /** For persona chats spawned from a main chat, the parent chat title. */
  parentTitle?: string;
};

export const POLL_QUESTION = 'If you could live in one season...';

export const chats: ChatSummary[] = [
  {
    id: 'main-summer',
    type: 'main',
    title: 'Understanding VC preferences',
  },
  {
    id: 'persona-zuckerberg',
    type: 'persona',
    title: 'Mark Zuckerberg',
    subtitle: 'Summer preference',
  },
];

export const DEFAULT_CHAT_ID = 'persona-zuckerberg';
