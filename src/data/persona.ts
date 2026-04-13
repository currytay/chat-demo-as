import type { IconName } from '../components/Icon';

export type PersonaDetail = {
  label: string;
  icon: IconName;
};

export type Persona = {
  id: string;
  name: string;
  role: string;
  organization: string;
  organizationLogo?: string;
  avatar: string;
  details: PersonaDetail[];
  response: {
    label: string;
    color: string;
  };
  comment: string;
};

export type Reasoning = {
  durationLabel: string; // e.g. "Worked for 0.7s"
  summary: string; // short headline shown when expanded
  detail: string; // longer grounding paragraph
};

export type Message =
  | {
      id: string;
      role: 'user';
      text: string;
      timestamp: string;
    }
  | {
      id: string;
      role: 'persona';
      text: string;
      reasoning: Reasoning;
    };

export const zuckerberg: Persona = {
  id: 'mark-zuckerberg',
  name: 'Mark Zuckerberg',
  role: 'CEO',
  organization: 'Meta Platforms, Inc.',
  organizationLogo: '/assets/meta-logo.jpeg',
  avatar: '/assets/zuck-avatar.png',
  details: [
    { label: 'Palo Alto, United States', icon: 'pin' },
    { label: 'Male', icon: 'male' },
    { label: 'Millenial', icon: 'people' },
    { label: 'Executive Level', icon: 'chart' },
    { label: 'Technology', icon: 'building' },
  ],
  response: {
    label: 'Summer',
    color: '#3a4eb0',
  },
  comment:
    '“It mirrors how I think about work and projects — pushing forward, building something new. It\u2019s a season that\u2019s all about progress, you know?”',
};

export const seedConversation: Message[] = [
  {
    id: 'm1',
    role: 'user',
    text: 'Hey Zuck',
    timestamp: '5:14 PM',
  },
  {
    id: 'm2',
    role: 'persona',
    text: 'Hey.',
    reasoning: {
      durationLabel: 'Thought for 0.2s',
      summary: 'Considering persona profile',
      detail:
        'Brief acknowledgment in line with the persona\u2019s direct, low-formality conversational style observed in public interviews.',
    },
  },
  {
    id: 'm3',
    role: 'user',
    text: 'what are you up to?',
    timestamp: '5:14 PM',
  },
  {
    id: 'm4',
    role: 'persona',
    text: 'I\u2019m spending a lot of time on our AI roadmap and the next generation of Quest hardware. We\u2019re reaching a point where the physical and digital worlds are starting to blend in a way that\u2019s never been possible before. It\u2019s an intense period of building, but I\u2019ve also been making sure to get on the mats for jiu-jitsu training to stay sharp. It\u2019s all about that balance of pushing the tech forward while staying physically disciplined.',
    reasoning: {
      durationLabel: 'Thought for 0.7s',
      summary: 'Considering persona profile and current priorities',
      detail:
        'Drew on persona profile: CEO of major tech company, known for intense work ethic and physical training routine. Weighted response toward product-building narrative based on current Meta priorities (AI, mixed reality hardware). Cross-referenced with persona\u2019s stated value of \u201cprogress\u201d from survey comment.',
    },
  },
];
