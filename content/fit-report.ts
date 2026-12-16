export const companies = {
  sema4: 'Sema4.ai',
  partnrup: 'PartnrUp',
  gray: 'Gray Television',
  edulence: 'Edulence',
  evie: 'Evie',
} as const
export type DemoId = keyof typeof companies
export const needs = {
  A: [
    {
      need: 'Real-time UIs that show what agents are doing',
      keywords: ['real-time', 'realtime', 'real time', 'live', 'websocket', 'what agents'],
      proof:
        'Built Sema4.ai’s live agent-run screens, so users follow runs and inspect logs as they happen, over WebSockets.',
      demoId: 'sema4',
    },
    {
      need: 'AI output people can trust and check',
      keywords: ['trust', 'eval', 'review', 'accuracy', 'extract', 'document', 'human'],
      proof:
        'Built the document review flow end to end: Reducto parsing, boxes over every field on the source PDF, and a panel where people correct values that become eval labels.',
      demoId: 'sema4',
    },
    {
      need: 'React and TypeScript in production',
      keywords: ['react', 'typescript', 'frontend', 'front-end'],
      proof: 'Shared React and TypeScript components across Sema4.ai’s web and desktop apps.',
      demoId: 'sema4',
    },
    {
      need: 'Backend and API work behind the UI',
      keywords: ['api', 'fastapi', 'python', 'backend', 'full-stack', 'full stack', 'fullstack'],
      proof: 'FastAPI, internal APIs and evaluation endpoints behind the review flow.',
      demoId: 'sema4',
    },
  ],
  B: [
    {
      need: 'Own the frontend end to end',
      keywords: ['frontend', 'front-end', 'own', 'ui', 'interface'],
      proof: 'Owned PartnrUp’s whole frontend with no PM or designer; the company rebranded around it.',
      demoId: 'partnrup',
    },
    {
      need: 'Work directly with founders on the product',
      keywords: ['founder', 'founding', 'early', 'startup', 'product'],
      proof: 'Shaped the creator-partnership workflows with the CEO and engineering team at gen.video.',
      demoId: 'partnrup',
    },
    {
      need: 'Modernize a stack while it keeps shipping',
      keywords: ['migrat', 'legacy', 'vue', 'laravel', 'refactor', 'moderniz'],
      proof:
        'Moved PartnrUp from Angular 1 and Laravel 4 to Vue 3 and Laravel 10 with the Principal Engineer.',
      demoId: 'partnrup',
    },
    {
      need: 'Data work at scale',
      keywords: ['data', 'pipeline', 'queue', 'scale', 'import', 'etl'],
      proof:
        'Built Gray Television’s migration tool: Laravel jobs and queues that moved 4M+ content items across 60+ stations.',
      demoId: 'gray',
    },
  ],
  H: [
    {
      need: 'Cross-platform product work',
      keywords: ['cross-platform', 'desktop', 'mobile', 'platform'],
      proof: 'Shared components across Sema4.ai’s web and desktop applications.',
      demoId: 'sema4',
    },
    {
      need: 'Shipping a flagship interface',
      keywords: ['ship', 'product', 'ui', 'frontend'],
      proof: 'End-to-end ownership of PartnrUp’s product interface at gen.video.',
      demoId: 'partnrup',
    },
  ],
} as const
export const demoCards = {
  sema4: {
    bg: 'linear-gradient(135deg,#2E5842,#3E7458)',
    mark: 'Sema4.ai',
    demo: 'Document Intelligence',
    why: 'Chat, Reducto parsing, bounding boxes and eval review.',
  },
  partnrup: {
    bg: 'linear-gradient(135deg,#5271FF,#55CDED)',
    mark: 'PartnrUp',
    demo: 'Creator Workspace',
    why: 'Airtable-style tables, custom fields and saved views.',
  },
  gray: {
    bg: 'linear-gradient(135deg,#17336B,#2D6FC0)',
    mark: 'Gray Television',
    demo: 'Station Migration',
    why: 'Laravel jobs and queues moving 4M+ items.',
  },
  edulence: {
    bg: 'linear-gradient(135deg,#23282D,#0073AA)',
    mark: 'Edulence',
    demo: 'Agent Platform',
    why: 'WordPress agent sites and K2 knowledge base apps.',
  },
  evie: {
    bg: 'linear-gradient(135deg,#111,#3A2A6E)',
    mark: 'Evie',
    demo: 'Currently building',
    why: 'His own product, built around the AI tools creators use.',
  },
} as const
export const storyCards = {
  A: ['sema4', 'evie', 'partnrup'],
  B: ['partnrup', 'gray', 'edulence'],
  H: ['sema4', 'partnrup'],
} as const
