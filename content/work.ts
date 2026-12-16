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
  title: string
  subline: string
  caption: string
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
    title: 'Document Intelligence',
    subline: 'Chat · Reducto parsing · bounding boxes · human eval',
    caption:
      'Darren built this flow end to end at Sema4.ai: the chat file drop, Reducto parsing, the bounding boxes and the eval panel, with React, TypeScript, FastAPI and evaluation endpoints. Rebuilt here as an illustration with a sample receipt; the real product belongs to Sema4.ai. Click any value to correct it.',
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
    title: 'Creator Workspace',
    subline: 'Sheet import · custom fields · saved views',
    caption:
      'Darren led the design and build of PartnrUp at gen.video: Airtable-style tables for creator partnerships, with sheet and handle imports, custom fields and saved views, so brands could track each creator’s stats, cost, product and contract in one place. Rebuilt here as an illustration with sample creators; the real product belongs to gen.video. Try switching views or clicking a status.',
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
    title: 'Station Migration',
    subline: 'Laravel jobs + queues · ingest · convert · validate · import',
    caption:
      'Darren built this migration tool at Gray Television. Each acquired station got a kickoff sprint: Laravel jobs and queues pulled in every article, post and asset, converted the API data to the destination platform’s schema, checked it against the Washington Post’s API standards, and imported it. When a station failed, he tracked the error, shipped a fix and re-ran the jobs. Rebuilt here as an illustration with sample numbers; the real tool belongs to Gray Television. If a station fails, you can hit Re-run yourself.',
  },
  {
    id: 'edulence',
    outcome: 'Ship sites and apps that agents actually use',
    co: 'Edulence',
    years: '2013 to 2015',
    goal: 'Get clients actually using the software day to day, not just licensing it.',
    did: 'I worked with clients to fit the product to how they really worked, adapted setup and training to match, and built a help desk to support them.',
    changed:
      'Account teams had a stronger case in renewal conversations, because clients were using what they paid for.',
    stack: 'Training · help desk · QA',
    tagline: 'Stronger renewal conversations',
    title: 'Agent Platform',
    subline: 'WordPress agent sites · K2 knowledge base apps',
    caption:
      'At Edulence, Darren built WordPress sites and apps for the agents of large insurance companies, so each agent could go live with their own branded site and quote forms. He also ran custom knowledge base apps on K2, a build-your-own-app platform with forms, approval workflows and user management, an early take on today’s no-code tools. Edulence is no longer around, so this is an illustration with made-up names; the agent, agency and carrier are fictional. Try the role checkboxes.',
  },
]
