import type { TechStackItem } from '../types/portfolio';

export const TECH_STACK_ROWS: TechStackItem[][] = [
  [
    { name: 'React' },
    { name: 'TypeScript' },
    { name: 'Next.js' },
    { name: 'Tailwind CSS' },
    { name: 'Vite' },
  ],
  [
    { name: 'Node.js' },
    { name: 'Python' },
    { name: 'PostgreSQL' },
    { name: 'REST API' },
    { name: 'Prisma' },
  ],
  [
    { name: 'Figma' },
    { name: 'GSAP' },
    { name: 'Motion' },
    { name: 'Git & GitHub' },
    { name: 'UI Systems' },
  ],
];

export interface CodeLineToken {
  text: string;
  color: string;
}

export const CODING_SNIPPET_LINES: CodeLineToken[][] = [
  [
    { text: 'interface ', color: '#C084FC' },
    { text: 'DigitalExperience ', color: '#38BDF8' },
    { text: '{', color: '#94A3B8' },
  ],
  [
    { text: '  precision', color: '#E2E8F0' },
    { text: ': ', color: '#94A3B8' },
    { text: "'pixel-perfect'", color: '#4ADE80' },
    { text: ';', color: '#94A3B8' },
  ],
  [
    { text: '  logic', color: '#E2E8F0' },
    { text: ': ', color: '#94A3B8' },
    { text: "'intelligent'", color: '#4ADE80' },
    { text: ';', color: '#94A3B8' },
  ],
  [
    { text: '  motion', color: '#E2E8F0' },
    { text: ': ', color: '#94A3B8' },
    { text: 'boolean', color: '#38BDF8' },
    { text: ';', color: '#94A3B8' },
  ],
  [{ text: '}', color: '#94A3B8' }],
  [],
  [
    { text: 'export const ', color: '#C084FC' },
    { text: 'buildFuture ', color: '#60A5FA' },
    { text: '= () => {', color: '#94A3B8' },
  ],
  [
    { text: '  const ', color: '#C084FC' },
    { text: 'stack ', color: '#E2E8F0' },
    { text: '= [', color: '#94A3B8' },
    { text: "'React'", color: '#4ADE80' },
    { text: ', ', color: '#94A3B8' },
    { text: "'TS'", color: '#4ADE80' },
    { text: ', ', color: '#94A3B8' },
    { text: "'AI'", color: '#4ADE80' },
    { text: '];', color: '#94A3B8' },
  ],
  [
    { text: '  return ', color: '#C084FC' },
    { text: 'craftSystem', color: '#FACC15' },
    { text: '({', color: '#94A3B8' },
  ],
  [
    { text: '    author', color: '#E2E8F0' },
    { text: ': ', color: '#94A3B8' },
    { text: "'Arya Yuda'", color: '#4ADE80' },
    { text: ',', color: '#94A3B8' },
  ],
  [
    { text: '    stack', color: '#E2E8F0' },
    { text: ',', color: '#94A3B8' },
  ],
  [
    { text: '    shipped', color: '#E2E8F0' },
    { text: ': ', color: '#94A3B8' },
    { text: 'true', color: '#FB923C' },
    { text: ',', color: '#94A3B8' },
  ],
  [{ text: '  });', color: '#94A3B8' }],
  [{ text: '};', color: '#94A3B8' }],
];
