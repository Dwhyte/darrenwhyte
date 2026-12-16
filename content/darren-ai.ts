export type StoryId = 'A' | 'B' | 'H'
export interface Answer {
  lead: string
  technologies: string[]
  relevantWork: { title: string; why: string; caseId: string }[]
  storyId: StoryId
  fit: 'strong' | 'partial' | 'out-of-scope'
}
export const stories: Record<StoryId, Answer> = {
  A: {
    lead: 'Darren has built the parts of AI products that help people trust them: live views of what agents are doing, and review flows that check extracted data against the source document.',
    technologies: [
      'React',
      'TypeScript',
      'WebSockets',
      'REST APIs',
      'FastAPI',
      'Reducto',
      'LLM integrations',
    ],
    relevantWork: [
      {
        title: 'Sema4.ai: live agent runs',
        why: 'Screens that let users follow agent runs and inspect logs as they happen.',
        caseId: 'sema4',
      },
      {
        title: 'Sema4.ai: document review',
        why: 'Full-stack flow for checking extracted fields against the source PDF.',
        caseId: 'sema4',
      },
      {
        title: 'Evie',
        why: 'His own product, built around the AI tools creators already use.',
        caseId: 'evie',
      },
    ],
    storyId: 'A',
    fit: 'strong',
  },
  B: {
    lead: 'Darren turns a product vision into a shipped interface, working with founders on the flows and owning the frontend that delivers them.',
    technologies: ['Vue 3', 'Laravel 10', 'TypeScript', 'React', 'API contracts', 'Data mapping'],
    relevantWork: [
      {
        title: 'gen.video / PartnrUp',
        why: 'Owned the whole frontend with no PM or designer; the company rebranded around it.',
        caseId: 'partnrup',
      },
      {
        title: 'Edulence',
        why: 'Fit the product to how clients actually worked, then trained them on it.',
        caseId: 'edulence',
      },
      {
        title: 'Sema4.ai',
        why: 'Shared React and TypeScript components across web and desktop.',
        caseId: 'sema4',
      },
    ],
    storyId: 'B',
    fit: 'strong',
  },
  H: {
    lead: 'Darren has shipped cross-platform product work at Sema4.ai and gen.video, including shared components for web and desktop apps.',
    technologies: ['TypeScript', 'React', 'Vue 3', 'REST APIs'],
    relevantWork: [
      {
        title: 'Sema4.ai',
        why: 'Shared components across web and desktop applications.',
        caseId: 'sema4',
      },
      {
        title: 'gen.video / PartnrUp',
        why: 'End-to-end ownership of a flagship product interface.',
        caseId: 'partnrup',
      },
    ],
    storyId: 'H',
    fit: 'out-of-scope',
  },
}
export const samples = {
  'AI agent platform role':
    'Senior frontend engineer for our AI agent platform. You will build real-time UIs that show what agents are doing, in React and TypeScript.',
  'Founding product engineer':
    'Founding product engineer at a seed-stage startup. Work with the CEO to turn our vision into the first version of the product.',
  'Senior iOS engineer': 'Senior iOS engineer. Swift, SwiftUI, five years shipping native apps.',
}
export function pick(role: string): Answer {
  if (/kubernetes|swift|\bios\b|android|rust|golang|embedded|c\+\+|clearance|phd|salesforce/i.test(role))
    return stories.H
  return /\b(ai|agents?|llm|ml|observability|genai|rag)\b/i.test(role) ? stories.A : stories.B
}
export const resumes = { A: 'AI-Product', B: 'Product-Engineer', H: 'General' }
