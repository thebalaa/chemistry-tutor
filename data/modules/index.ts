import { Module } from '@/types/module';

export const MODULES: Module[] = [
  {
    id: 'lab-safety',
    title: 'Lab Safety & Scientific Method',
    description: 'Learn essential lab safety rules and the scientific method for conducting experiments.',
    order: 1,
    topics: [
      'Lab safety rules and equipment',
      'Safety symbols and hazard signs',
      'Steps of the scientific method',
      'Making observations and predictions',
      'Designing simple experiments',
    ],
    estimatedTime: '45 minutes',
    objectives: [
      'Identify common lab safety equipment and their uses',
      'Recognize and explain safety symbols',
      'List the steps of the scientific method in order',
      'Design a simple scientific experiment',
    ],
  },
  {
    id: 'what-is-matter',
    title: 'What is Matter?',
    description: 'Explore the fundamental concept of matter and its properties.',
    order: 2,
    topics: [
      'Definition of matter',
      'Mass and volume',
      'Properties of matter',
      'Physical vs. chemical properties',
    ],
    estimatedTime: '40 minutes',
    objectives: [
      'Define matter and identify examples',
      'Explain the difference between mass and volume',
      'Distinguish between physical and chemical properties',
    ],
    prerequisites: ['lab-safety'],
  },
  {
    id: 'atoms-elements',
    title: 'Atoms & Elements',
    description: 'Discover the building blocks of matter - atoms and elements.',
    order: 3,
    topics: [
      'What are atoms?',
      'Parts of an atom (protons, neutrons, electrons)',
      'What are elements?',
      'Common elements and their symbols',
    ],
    estimatedTime: '50 minutes',
    objectives: [
      'Describe the structure of an atom',
      'Explain what makes each element unique',
      'Recognize common element symbols',
    ],
    prerequisites: ['what-is-matter'],
  },
  {
    id: 'periodic-table',
    title: 'The Periodic Table',
    description: 'Learn to navigate and understand the periodic table of elements.',
    order: 4,
    topics: [
      'Organization of the periodic table',
      'Periods and groups',
      'Metals, nonmetals, and metalloids',
      'Using the periodic table',
    ],
    estimatedTime: '45 minutes',
    objectives: [
      'Explain how the periodic table is organized',
      'Locate elements on the periodic table',
      'Classify elements as metals, nonmetals, or metalloids',
    ],
    prerequisites: ['atoms-elements'],
  },
  {
    id: 'states-of-matter',
    title: 'States of Matter',
    description: 'Explore the three common states of matter and phase changes.',
    order: 5,
    topics: [
      'Solids, liquids, and gases',
      'Particle behavior in each state',
      'Phase changes (melting, freezing, evaporation, etc.)',
      'Temperature and state changes',
    ],
    estimatedTime: '50 minutes',
    objectives: [
      'Describe the properties of solids, liquids, and gases',
      'Explain how particles behave in each state',
      'Identify and describe phase changes',
    ],
    prerequisites: ['what-is-matter'],
  },
  {
    id: 'physical-chemical-changes',
    title: 'Physical vs Chemical Changes',
    description: 'Learn to distinguish between physical and chemical changes in matter.',
    order: 6,
    topics: [
      'What is a physical change?',
      'What is a chemical change?',
      'Signs of chemical reactions',
      'Reversible and irreversible changes',
    ],
    estimatedTime: '45 minutes',
    objectives: [
      'Distinguish between physical and chemical changes',
      'Identify signs of chemical reactions',
      'Provide examples of both types of changes',
    ],
    prerequisites: ['states-of-matter'],
  },
  {
    id: 'mixtures-solutions',
    title: 'Mixtures & Solutions',
    description: 'Understand different types of mixtures and how to separate them.',
    order: 7,
    topics: [
      'Heterogeneous vs. homogeneous mixtures',
      'Solutions, suspensions, and colloids',
      'Solutes and solvents',
      'Separating mixtures',
    ],
    estimatedTime: '50 minutes',
    objectives: [
      'Classify mixtures as heterogeneous or homogeneous',
      'Explain the components of a solution',
      'Describe methods for separating mixtures',
    ],
    prerequisites: ['physical-chemical-changes'],
  },
  {
    id: 'acids-bases',
    title: 'Acids & Bases',
    description: 'Explore the properties of acids and bases and the pH scale.',
    order: 8,
    topics: [
      'Properties of acids',
      'Properties of bases',
      'The pH scale',
      'Common acids and bases',
      'Neutralization reactions',
    ],
    estimatedTime: '50 minutes',
    objectives: [
      'Identify properties of acids and bases',
      'Use the pH scale to classify substances',
      'Explain neutralization reactions',
    ],
    prerequisites: ['mixtures-solutions'],
  },
  {
    id: 'energy-chemistry',
    title: 'Energy in Chemistry',
    description: 'Learn about energy changes in chemical reactions.',
    order: 9,
    topics: [
      'What is energy?',
      'Endothermic reactions',
      'Exothermic reactions',
      'Energy diagrams',
      'Conservation of energy',
    ],
    estimatedTime: '45 minutes',
    objectives: [
      'Define endothermic and exothermic reactions',
      'Identify examples of energy changes',
      'Explain the law of conservation of energy',
    ],
    prerequisites: ['physical-chemical-changes'],
  },
  {
    id: 'chemical-reactions',
    title: 'Simple Chemical Reactions',
    description: 'Understand basic types of chemical reactions.',
    order: 10,
    topics: [
      'Chemical equations',
      'Reactants and products',
      'Types of reactions (synthesis, decomposition, etc.)',
      'Balancing simple equations',
    ],
    estimatedTime: '55 minutes',
    objectives: [
      'Read and write simple chemical equations',
      'Identify reactants and products',
      'Recognize common types of reactions',
    ],
    prerequisites: ['atoms-elements', 'energy-chemistry'],
  },
  {
    id: 'chemistry-real-world',
    title: 'Chemistry in the Real World',
    description: 'Discover how chemistry impacts everyday life.',
    order: 11,
    topics: [
      'Chemistry in cooking',
      'Chemistry in cleaning',
      'Environmental chemistry',
      'Chemistry in health and medicine',
      'Future applications of chemistry',
    ],
    estimatedTime: '50 minutes',
    objectives: [
      'Identify chemistry in everyday activities',
      'Explain how chemistry solves real-world problems',
      'Discuss the importance of chemistry in society',
    ],
    prerequisites: ['chemical-reactions'],
  },
];

export function getModuleById(id: string): Module | undefined {
  return MODULES.find((module) => module.id === id);
}

export function getModulesByPrerequisite(prerequisiteId: string): Module[] {
  return MODULES.filter((module) =>
    module.prerequisites?.includes(prerequisiteId)
  );
}
