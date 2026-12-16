export const filters = {
  'All work': ['sema4', 'partnrup', 'gray', 'edulence'],
  'AI products': ['sema4'],
  Frontend: ['sema4', 'partnrup'],
  'Product design': ['partnrup'],
  'Data migration': ['gray'],
  'Customer adoption': ['edulence'],
} as const
export type CompanyId = (typeof filters)['All work'][number]
export interface Company {
  id: CompanyId
  co: string
  outcome: string
  years: string
  goal: string
  did: string
  changed: string
  stack: string
  tagline: string
  steps: string[]
  sketch: string
  tiles: {
    name: string
    agent: 'PM' | 'Engineer' | 'Designer'
    demo:
      'LiveRun' | 'DocReview' | 'Kanban' | 'VueMigration' | 'Stations' | 'Terminal' | 'Adoption' | 'Helpdesk'
  }[]
}
export const companies: Company[] = [
  {
    id: 'sema4',
    outcome: 'Build AI features people can trust',
    co: 'Sema4.ai',
    years: '2025 to 2026',
    goal: 'Give people a clear view into what their AI agents were doing, and a way to check AI-extracted data before relying on it.',
    did: 'Two separate projects. First, screens in the web and desktop apps that let users follow live agent runs and inspect logs, built with React, TypeScript, shared components, REST APIs and WebSockets.\nSecond, I owned a full-stack document review flow so people could verify extracted fields against the source PDF, with FastAPI, Reducto, internal APIs and evaluation endpoints.',
    changed:
      'Users could watch agents work in real time instead of guessing, and teams could tell whether extracted data matched what people actually needed.',
    stack: 'React · TypeScript · WebSockets · FastAPI · Reducto',
    tagline: 'Live agent views · verified PDF extraction',
    tiles: [
      {
        demo: 'LiveRun',
        name: 'Live agent runs',
        agent: 'Engineer',
      },
      {
        demo: 'DocReview',
        name: 'Document review',
        agent: 'Engineer',
      },
    ],
    steps: [
      'Sit with PMs and designers: what do people need to see while an agent runs?',
      'Refine the Node.js API contracts and the events a run emits',
      'React and TypeScript screens with shared components for web and desktop, live over WebSockets',
      'Evaluation endpoints compare extracted data with what users expected',
    ],
    sketch:
      "// live agent run (illustrative)\ntype RunEvent =\n  | { kind: 'step'; tool: string; ms: number }\n  | { kind: 'log'; line: string }\n \nsocket.on('run:event', (e: RunEvent) =>\n  timeline.append(e))\n \nverify(field, sourcePdf) // matches source",
  },
  {
    id: 'partnrup',
    outcome: 'Turn a product vision into something people can use',
    co: 'gen.video / PartnrUp',
    years: '2022 to 2025',
    goal: 'Give consumer brands one place to organize partnerships and campaigns with UGC creators, from discovery through delivery.',
    did: 'I owned the whole frontend, with no PM or designer, and led the design and build of the interface. I worked with the CEO and engineering team to shape the creator-partnership workflows, and owned data mapping and API contracts for the key flows.\nWith the Principal Engineer I helped move the stack from Angular 1 and Laravel 4 to Vue 3 and Laravel 10, and mentored junior engineers.',
    changed: 'PartnrUp became the product the company rebranded around.',
    stack: 'Vue 3 · Laravel 10 · TypeScript · monorepo',
    tagline: 'The company rebranded around it',
    tiles: [
      {
        demo: 'Kanban',
        name: 'Creator partnerships',
        agent: 'Designer',
      },
      {
        demo: 'VueMigration',
        name: 'Angular 1 to Vue 3',
        agent: 'Engineer',
      },
    ],
    steps: [
      'Work with the CEO to turn Canva concepts and workflow sketches into user flows',
      'Requirements both teams can build from, plus API contracts for creators, brands and deals',
      'The whole Vue 3 frontend in a monorepo, moving off Angular 1 and Laravel 4',
      'Map existing social-media data in and mentor the junior engineers',
    ],
    sketch:
      "// a partnership, end to end (illustrative)\ninterface Partnership {\n  brandId: string\n  creatorId: string\n  stage: 'discovered' | 'negotiating'\n       | 'delivered'\n}",
  },
  {
    id: 'gray',
    outcome: 'Move critical content without losing any',
    co: 'Gray Television',
    years: '2020 to 2022',
    goal: 'Bring newly acquired stations onto Gray’s systems as the company integrated acquisitions.',
    did: 'I led the station-content migration from planning through rollout, built two migration tools, and worked with senior leadership along the way.',
    changed: 'More than 4 million content items moved across 60+ stations.',
    stack: 'Data migration · stakeholder management',
    tagline: '4M+ items · 60+ stations',
    tiles: [
      {
        demo: 'Stations',
        name: 'Station migration',
        agent: 'PM',
      },
      {
        demo: 'Terminal',
        name: 'Migration tooling',
        agent: 'Engineer',
      },
    ],
    steps: [
      'With senior leadership: what moves, in what order, and when',
      'Match each acquired station’s content to Gray’s systems',
      'Two migration tools to move it safely',
      'Station by station, until all 60+ were across',
    ],
    sketch:
      '// migrate one station (illustrative)\nfor await (const item of source.items(station)) {\n  await target.upsert(mapItem(item))\n  progress.tick(station.id)\n}',
  },
  {
    id: 'edulence',
    outcome: 'Help customers adopt software',
    co: 'Edulence',
    years: '2013 to 2015',
    goal: 'Get clients actually using the software day to day, not just licensing it.',
    did: 'I worked with clients to fit the product to how they really worked, adapted setup and training to match, and built a help desk to support them.',
    changed:
      'Account teams had a stronger case in renewal conversations, because clients were using what they paid for.',
    stack: 'Training · help desk · QA',
    tagline: 'Stronger renewal conversations',
    tiles: [
      {
        demo: 'Adoption',
        name: 'Client adoption',
        agent: 'PM',
      },
      {
        demo: 'Helpdesk',
        name: 'Help desk',
        agent: 'PM',
      },
    ],
    steps: [
      'Watch how each client actually works day to day',
      'Adapt setup and training to fit that workflow',
      'Training videos, PDF guides and a help desk',
      'Support through launch, so renewals had a stronger case',
    ],
    sketch:
      'Map the client’s current workflow\nConfigure the app to match\nRecord the training walkthrough\nOpen the help desk channel',
  },
]
