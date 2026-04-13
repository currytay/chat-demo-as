import type { Reasoning } from './persona';

import type { IconName } from '../components/Icon';

export type CitationTooltipData =
  | { type: 'persona'; name: string; avatar: string; quote: string }
  | { type: 'info'; icon: IconName; headline: string; subtitle: string };

export type Segment =
  | { type: 'text'; content: string }
  | { type: 'citation'; label: string; dotColor?: string; tooltip?: CitationTooltipData }
  | { type: 'tag'; label: string };

export type MainMessage =
  | {
      id: string;
      role: 'user';
      segments: Segment[];
      timestamp?: string;
    }
  | {
      id: string;
      role: 'assistant';
      segments: Segment[];
      reasoning: Reasoning;
      footer?: { label: string; count: number };
    };

export const seedMainConversation: MainMessage[] = [
  {
    id: 'mc-1',
    role: 'user',
    timestamp: '3:42 PM',
    segments: [
      { type: 'text', content: 'How many respondents from the ' },
      { type: 'tag', label: 'Venture Capital' },
      { type: 'text', content: ' cohort prefer summer?' },
    ],
  },
  {
    id: 'mc-2',
    role: 'assistant',
    reasoning: {
      durationLabel: 'Thought for 6s',
      summary: '',
      detail:
        'Queried simulation results for the Venture Capital cohort. Filtered by response: Summer. Counted 9 matching personas and identified notable names by public profile prominence.',
    },
    segments: [
      { type: 'text', content: 'A total of 8 respondents from the ' },
      {
        type: 'citation',
        label: 'Venture Capital',
        tooltip: {
          type: 'info',
          icon: 'people',
          headline: 'Venture Capital',
          subtitle: '64 respondents are in this cohort',
        },
      },
      { type: 'text', content: ' cohort selected ' },
      {
        type: 'citation',
        label: 'Summer',
        tooltip: {
          type: 'info',
          icon: 'response',
          headline: 'Summer',
          subtitle: '25% of respondents selected Summer as their top choice',
        },
      },
      { type: 'text', content: ' as their ideal season.' },
    ],
  },
  {
    id: 'mc-3',
    role: 'user',
    timestamp: '3:43 PM',
    segments: [{ type: 'text', content: 'Why did they each pick summer?' }],
  },
  {
    id: 'mc-4',
    role: 'assistant',
    reasoning: {
      durationLabel: 'Thought for 34s',
      summary: '',
      detail:
        'Aggregated free-text responses from 9 Venture Capital personas who selected Summer. Extracted dominant themes by frequency and distinctiveness. Quoted representative phrases from across the cohort.',
    },
    segments: [
      {
        type: 'text',
        content:
          'VC respondents who chose summer consistently frame it as the season that best mirrors how they want to operate year-round. The dominant theme is ',
      },
      {
        type: 'citation',
        label: 'peak energy',
        tooltip: {
          type: 'persona',
          name: 'Mary Meeker',
          avatar: '/assets/mary-meeker.png',
          quote: '\u201CI\u2019m a different person when the sun\u2019s out at 6am. More patient, more present, harder to rattle.\u201D',
        },
      },
      {
        type: 'text',
        content:
          " \u2014 longer days, better mood, a version of themselves they\u2019d choose permanently. Several tie it to ",
      },
      {
        type: 'citation',
        label: 'outdoor rituals',
        tooltip: {
          type: 'persona',
          name: 'Ben Horowitz',
          avatar: '/assets/ben-horowitz.png',
          quote: '\u201CTwenty years chasing summer swells around the world. If I never had to pull on a wetsuit again, I\u2019d consider that a life well bargained.\u201D',
        },
      },
      {
        type: 'text',
        content:
          ' like surfing, running, and sailing that sharpen their thinking.\n\nA smaller cluster cites ',
      },
      {
        type: 'citation',
        label: 'openness and momentum',
        tooltip: {
          type: 'persona',
          name: 'Andrew Chen',
          avatar: '/assets/andrew-chen.png',
          quote: '\u201CThe world is more open in summer. People say yes to things. I\u2019d take a full year of that over any other version of normal life, easily.\u201D',
        },
      },
      {
        type: 'text',
        content:
          ' \u2014 people say yes more easily, deals close faster, and the professional rhythm feels less forced. Family and ',
      },
      {
        type: 'citation',
        label: 'school-out energy',
        tooltip: {
          type: 'persona',
          name: 'Brian Kim',
          avatar: '/assets/brian-kim.png',
          quote: '\u201CSchool-out energy never gets old.\u201D',
        },
      },
      {
        type: 'text',
        content:
          ' surface in a few responses, though even these frame summer through the lens of operating at their best, not just leisure.',
      },
    ],
    footer: {
      label: '\u201CWhy did you pick Summer?\u201D',
      count: 8,
    },
  },
];
