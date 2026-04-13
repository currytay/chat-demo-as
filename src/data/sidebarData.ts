import type { Persona } from './persona';

export type SidebarPersona = {
  id: string;
  name: string;
  avatar: string;
  quote: string;
  persona: Persona;
};

export const sidebarPersonas: SidebarPersona[] = [
  {
    id: 'ben-horowitz',
    name: 'Ben Horowitz',
    avatar: '/assets/ben-horowitz.png',
    quote:
      '\u201CTwenty years chasing summer swells around the world. If I never had to pull on a wetsuit again, I\u2019d consider that a life well bargained.\u201D',
    persona: {
      id: 'ben-horowitz',
      name: 'Ben Horowitz',
      role: 'Co-founder & General Partner',
      organization: 'Andreessen Horowitz',
      avatar: '/assets/ben-horowitz.png',
      details: [
        { label: 'Menlo Park, United States', icon: 'pin' },
        { label: 'Male', icon: 'male' },
        { label: 'Gen X', icon: 'people' },
        { label: 'Executive Level', icon: 'chart' },
        { label: 'Venture Capital', icon: 'building' },
      ],
      response: { label: 'Summer', color: '#3a4eb0' },
      comment:
        '\u201CTwenty years chasing summer swells around the world. If I never had to pull on a wetsuit again, I\u2019d consider that a life well bargained.\u201D',
    },
  },
  {
    id: 'andrew-chen',
    name: 'Andrew Chen',
    avatar: '/assets/andrew-chen.png',
    quote:
      '\u201CThe world is more open in summer. People say yes to things. I\u2019d take a full year of that over any other version of normal life, easily.\u201D',
    persona: {
      id: 'andrew-chen',
      name: 'Andrew Chen',
      role: 'General Partner',
      organization: 'Andreessen Horowitz',
      avatar: '/assets/andrew-chen.png',
      details: [
        { label: 'San Francisco, United States', icon: 'pin' },
        { label: 'Male', icon: 'male' },
        { label: 'Millenial', icon: 'people' },
        { label: 'Executive Level', icon: 'chart' },
        { label: 'Venture Capital', icon: 'building' },
      ],
      response: { label: 'Summer', color: '#3a4eb0' },
      comment:
        '\u201CThe world is more open in summer. People say yes to things. I\u2019d take a full year of that over any other version of normal life, easily.\u201D',
    },
  },
  {
    id: 'mary-meeker',
    name: 'Mary Meeker',
    avatar: '/assets/mary-meeker.png',
    quote:
      '\u201CI\u2019m a different person when the sun\u2019s out at 6am. More patient, more present, harder to rattle. I\u2019d happily live in that version of me.\u201D',
    persona: {
      id: 'mary-meeker',
      name: 'Mary Meeker',
      role: 'Founder & General Partner',
      organization: 'Bond Capital',
      avatar: '/assets/mary-meeker.png',
      details: [
        { label: 'Menlo Park, United States', icon: 'pin' },
        { label: 'Female', icon: 'male' },
        { label: 'Boomer', icon: 'people' },
        { label: 'Executive Level', icon: 'chart' },
        { label: 'Venture Capital', icon: 'building' },
      ],
      response: { label: 'Summer', color: '#3a4eb0' },
      comment:
        '\u201CI\u2019m a different person when the sun\u2019s out at 6am. More patient, more present, harder to rattle. I\u2019d happily live in that version of me.\u201D',
    },
  },
  {
    id: 'luciana-lixandru',
    name: 'Luciana Lixandru',
    avatar: '/assets/luciana-lixandru.png',
    quote:
      '\u201CI run my best in the heat. Cold mornings break me. Give me sunrises and 70-degree air all year and I\u2019d be a fundamentally better person.\u201D',
    persona: {
      id: 'luciana-lixandru',
      name: 'Luciana Lixandru',
      role: 'Partner',
      organization: 'Sequoia Capital',
      avatar: '/assets/luciana-lixandru.png',
      details: [
        { label: 'London, United Kingdom', icon: 'pin' },
        { label: 'Female', icon: 'male' },
        { label: 'Millenial', icon: 'people' },
        { label: 'Senior Level', icon: 'chart' },
        { label: 'Venture Capital', icon: 'building' },
      ],
      response: { label: 'Summer', color: '#3a4eb0' },
      comment:
        '\u201CI run my best in the heat. Cold mornings break me. Give me sunrises and 70-degree air all year and I\u2019d be a fundamentally better person.\u201D',
    },
  },
  {
    id: 'brian-kim',
    name: 'Brian Kim',
    avatar: '/assets/brian-kim.png',
    quote: '\u201CSchool-out energy never gets old.\u201D',
    persona: {
      id: 'brian-kim',
      name: 'Brian Kim',
      role: 'Principal',
      organization: 'Accel Partners',
      avatar: '/assets/brian-kim.png',
      details: [
        { label: 'Palo Alto, United States', icon: 'pin' },
        { label: 'Male', icon: 'male' },
        { label: 'Millenial', icon: 'people' },
        { label: 'Mid-Senior Level', icon: 'chart' },
        { label: 'Venture Capital', icon: 'building' },
      ],
      response: { label: 'Summer', color: '#3a4eb0' },
      comment: '\u201CSchool-out energy never gets old.\u201D',
    },
  },
  {
    id: 'check-warner',
    name: 'Check Warner',
    avatar: '/assets/check-warner.png',
    quote:
      '\u201CSummer is when the best conversations happen \u2014 long dinners, loose agendas, the kind of honesty you don\u2019t get in a boardroom. I\u2019d keep that energy year-round.\u201D',
    persona: {
      id: 'check-warner',
      name: 'Check Warner',
      role: 'Co-founder & Managing Partner',
      organization: 'Ada Ventures',
      avatar: '/assets/check-warner.png',
      details: [
        { label: 'London, United Kingdom', icon: 'pin' },
        { label: 'Female', icon: 'male' },
        { label: 'Millenial', icon: 'people' },
        { label: 'Executive Level', icon: 'chart' },
        { label: 'Venture Capital', icon: 'building' },
      ],
      response: { label: 'Summer', color: '#3a4eb0' },
      comment:
        '\u201CSummer is when the best conversations happen \u2014 long dinners, loose agendas, the kind of honesty you don\u2019t get in a boardroom. I\u2019d keep that energy year-round.\u201D',
    },
  },
  {
    id: 'bill-gurley',
    name: 'Bill Gurley',
    avatar: '/assets/bill-gurley.png',
    quote:
      '\u201CMy best investment decisions started as a hunch on a long July run. Something about the heat strips away the noise. I\u2019d never trade that clarity.\u201D',
    persona: {
      id: 'bill-gurley',
      name: 'Bill Gurley',
      role: 'General Partner',
      organization: 'Benchmark',
      avatar: '/assets/bill-gurley.png',
      details: [
        { label: 'Austin, United States', icon: 'pin' },
        { label: 'Male', icon: 'male' },
        { label: 'Gen X', icon: 'people' },
        { label: 'Executive Level', icon: 'chart' },
        { label: 'Venture Capital', icon: 'building' },
      ],
      response: { label: 'Summer', color: '#3a4eb0' },
      comment:
        '\u201CMy best investment decisions started as a hunch on a long July run. Something about the heat strips away the noise. I\u2019d never trade that clarity.\u201D',
    },
  },
  {
    id: 'micky-malka',
    name: 'Micky Malka',
    avatar: '/assets/micky-malka.png',
    quote:
      '\u201CEveryone\u2019s in a polo shirt and a slightly better mood. LP meetings happen on docks. I\u2019d run my fund in eternal August if I could pick.\u201D',
    persona: {
      id: 'micky-malka',
      name: 'Micky Malka',
      role: 'Founder & Managing Partner',
      organization: 'Ribbit Capital',
      avatar: '/assets/micky-malka.png',
      details: [
        { label: 'Palo Alto, United States', icon: 'pin' },
        { label: 'Male', icon: 'male' },
        { label: 'Gen X', icon: 'people' },
        { label: 'Executive Level', icon: 'chart' },
        { label: 'Financial Services', icon: 'building' },
      ],
      response: { label: 'Summer', color: '#3a4eb0' },
      comment:
        '\u201CEveryone\u2019s in a polo shirt and a slightly better mood. LP meetings happen on docks. I\u2019d run my fund in eternal August if I could pick.\u201D',
    },
  },
];
