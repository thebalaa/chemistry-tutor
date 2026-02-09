// GHS (Globally Harmonized System) Hazard Pictograms
// These are standardized safety symbols used worldwide

export interface SafetySymbol {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  hazards: string[];
  examples: string[];
}

export const SAFETY_SYMBOLS: SafetySymbol[] = [
  {
    id: 'explosive',
    name: 'Explosive',
    description: 'Materials that can explode under certain conditions',
    imageUrl: 'https://pubchem.ncbi.nlm.nih.gov/images/ghs/GHS01.svg',
    hazards: ['Explosion', 'Fire', 'Projectiles'],
    examples: ['Fireworks', 'Some chemicals that react violently'],
  },
  {
    id: 'flammable',
    name: 'Flammable',
    description: 'Materials that catch fire easily',
    imageUrl: 'https://pubchem.ncbi.nlm.nih.gov/images/ghs/GHS02.svg',
    hazards: ['Fire hazard', 'Can ignite easily'],
    examples: ['Alcohol', 'Gasoline', 'Acetone'],
  },
  {
    id: 'oxidizing',
    name: 'Oxidizing',
    description: 'Materials that help other materials burn',
    imageUrl: 'https://pubchem.ncbi.nlm.nih.gov/images/ghs/GHS03.svg',
    hazards: ['Can cause or intensify fire', 'May cause combustion'],
    examples: ['Bleach', 'Hydrogen peroxide', 'Pool chemicals'],
  },
  {
    id: 'compressed-gas',
    name: 'Compressed Gas',
    description: 'Gas stored under pressure',
    imageUrl: 'https://pubchem.ncbi.nlm.nih.gov/images/ghs/GHS04.svg',
    hazards: ['Explosion if heated', 'Pressurized container'],
    examples: ['Propane tanks', 'Spray cans', 'Gas cylinders'],
  },
  {
    id: 'corrosive',
    name: 'Corrosive',
    description: 'Materials that can damage skin or metals',
    imageUrl: 'https://pubchem.ncbi.nlm.nih.gov/images/ghs/GHS05.svg',
    hazards: ['Burns skin', 'Damages materials', 'Eye damage'],
    examples: ['Strong acids', 'Strong bases', 'Drain cleaners'],
  },
  {
    id: 'toxic',
    name: 'Acute Toxicity',
    description: 'Materials that are poisonous and can cause serious harm',
    imageUrl: 'https://pubchem.ncbi.nlm.nih.gov/images/ghs/GHS06.svg',
    hazards: ['Poisoning', 'Serious health effects', 'Can be fatal'],
    examples: ['Pesticides', 'Heavy metal compounds', 'Some cleaning products'],
  },
  {
    id: 'health-hazard',
    name: 'Health Hazard',
    description: 'Materials that can cause long-term health problems',
    imageUrl: 'https://pubchem.ncbi.nlm.nih.gov/images/ghs/GHS08.svg',
    hazards: ['Cancer risk', 'Respiratory problems', 'Organ damage'],
    examples: ['Asbestos', 'Formaldehyde', 'Some solvents'],
  },
  {
    id: 'irritant',
    name: 'Irritant',
    description: 'Materials that can irritate skin, eyes, or breathing',
    imageUrl: 'https://pubchem.ncbi.nlm.nih.gov/images/ghs/GHS07.svg',
    hazards: ['Skin irritation', 'Eye irritation', 'Respiratory irritation'],
    examples: ['Mild detergents', 'Some adhesives', 'Dust'],
  },
  {
    id: 'environmental',
    name: 'Environmental Hazard',
    description: 'Materials harmful to aquatic life and the environment',
    imageUrl: 'https://pubchem.ncbi.nlm.nih.gov/images/ghs/GHS09.svg',
    hazards: ['Toxic to fish', 'Harmful to water', 'Damages ecosystem'],
    examples: ['Pesticides', 'Oil', 'Some chemicals'],
  },
];

export function getSafetySymbol(id: string): SafetySymbol | undefined {
  return SAFETY_SYMBOLS.find(symbol => symbol.id === id);
}

export function getSafetySymbolsByIds(ids: string[]): SafetySymbol[] {
  return ids.map(id => getSafetySymbol(id)).filter((s): s is SafetySymbol => s !== undefined);
}
