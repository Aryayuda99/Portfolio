import type { TechStackItem } from '../types/portfolio';

export const TECH_STACK_ITEMS: TechStackItem[] = [
  { id: 'html5', name: 'HTML5' },
  { id: 'css3', name: 'CSS3' },
  { id: 'javascript', name: 'JavaScript' },
  { id: 'react', name: 'React' },
  { id: 'mysql', name: 'MySQL' },
  { id: 'figma', name: 'Figma' },
  { id: 'laravel', name: 'Laravel' },
  { id: 'php', name: 'PHP' },
];

export const TECH_STACK_ROWS: TechStackItem[][] = [
  [
    { id: 'html5', name: 'HTML5' },
    { id: 'css3', name: 'CSS3' },
    { id: 'javascript', name: 'JavaScript' },
    { id: 'react', name: 'React' },
    { id: 'mysql', name: 'MySQL' },
    { id: 'figma', name: 'Figma' },
    { id: 'laravel', name: 'Laravel' },
    { id: 'php', name: 'PHP' },
  ],
  [
    { id: 'react', name: 'React' },
    { id: 'laravel', name: 'Laravel' },
    { id: 'php', name: 'PHP' },
    { id: 'mysql', name: 'MySQL' },
    { id: 'figma', name: 'Figma' },
    { id: 'javascript', name: 'JavaScript' },
    { id: 'html5', name: 'HTML5' },
    { id: 'css3', name: 'CSS3' },
  ],
  [
    { id: 'figma', name: 'Figma' },
    { id: 'javascript', name: 'JavaScript' },
    { id: 'html5', name: 'HTML5' },
    { id: 'css3', name: 'CSS3' },
    { id: 'php', name: 'PHP' },
    { id: 'laravel', name: 'Laravel' },
    { id: 'react', name: 'React' },
    { id: 'mysql', name: 'MySQL' },
  ],
];

export interface CodeLineToken {
  text: string;
  color: string;
}

export const CODING_SNIPPET_LINES: CodeLineToken[][] = [
  [
    { text: 'const ', color: '#C084FC' },
    { text: 'mindset ', color: '#E2E8F0' },
    { text: '= {', color: '#94A3B8' },
  ],
  [
    { text: '  curious', color: '#E2E8F0' },
    { text: ': ', color: '#94A3B8' },
    { text: 'true', color: '#FB923C' },
    { text: ',', color: '#94A3B8' },
  ],
  [
    { text: '  learn', color: '#E2E8F0' },
    { text: ': ', color: '#94A3B8' },
    { text: "'always'", color: '#4ADE80' },
    { text: ',', color: '#94A3B8' },
  ],
  [
    { text: '  stack', color: '#E2E8F0' },
    { text: ': [', color: '#94A3B8' },
    { text: "'React'", color: '#4ADE80' },
    { text: ', ', color: '#94A3B8' },
    { text: "'Laravel'", color: '#4ADE80' },
    { text: ']', color: '#94A3B8' },
  ],
  [{ text: '};', color: '#94A3B8' }],
  [],
  [
    { text: 'igniteFlame', color: '#FACC15' },
    { text: '(mindset);', color: '#94A3B8' },
  ],
];

export const ABOUT_QUOTE = {
  quote: '"Education is the kindling of a flame, not the filling of a vessel."',
  author: '— Socrates',
  description:
    'Pendidikan bukan tentang mengisi pikiran dengan informasi, tetapi tentang menyalakan rasa ingin tahu yang mendorong kita untuk terus belajar dan berkembang.',
};
