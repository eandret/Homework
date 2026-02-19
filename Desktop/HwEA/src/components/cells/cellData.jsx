export const intestinalCells = [
  {
    id: 'enterocyte',
    name: 'Enterocyte',
    shapeType: 'enterocyte',
    color: '#7eb8c9',
    location: 'Villus surface',
    shape: 'Tall columnar with brush border (microvilli)',
    functions: [
      'Absorbs nutrients from digested food',
      'Contains digestive enzymes on surface',
      'Transports water and electrolytes',
      'Forms tight junctions for barrier function'
    ],
    funFact: 'Each enterocyte has about 3,000 microvilli, increasing surface area 600-fold!'
  },
  {
    id: 'goblet',
    name: 'Goblet Cell',
    shapeType: 'goblet',
    color: '#a8d5ba',
    location: 'Throughout epithelium',
    shape: 'Wine glass/goblet shaped with mucin granules',
    functions: [
      'Secretes protective mucus layer',
      'Produces mucin glycoproteins',
      'Lubricates intestinal passage',
      'Creates barrier against pathogens'
    ],
    funFact: 'Goblet cells can release all their mucus in seconds when triggered by irritants!'
  },
  {
    id: 'paneth',
    name: 'Paneth Cell',
    shapeType: 'paneth',
    color: '#f4b8b8',
    location: 'Base of intestinal crypts',
    shape: 'Pyramidal with large red/pink granules',
    functions: [
      'Secretes antimicrobial peptides (defensins)',
      'Produces lysozyme to kill bacteria',
      'Supports stem cell niche',
      'Regulates gut microbiome composition'
    ],
    funFact: 'Paneth cells are the "security guards" of the gut, living for about 2 months!'
  },
  {
    id: 'mCell',
    name: 'M Cell (Microfold)',
    shapeType: 'mCell',
    color: '#d4b8e8',
    location: 'Over Peyer\'s patches',
    shape: 'Dome-shaped with reduced microvilli and basal pocket',
    functions: [
      'Samples antigens from gut lumen',
      'Transports pathogens to immune cells',
      'Initiates immune responses',
      'Has pocket containing lymphocytes'
    ],
    funFact: 'M cells are the "taste testers" that help your immune system learn about gut contents!'
  },
  {
    id: 'enteroendocrine',
    name: 'Enteroendocrine Cell',
    shapeType: 'enteroendocrine',
    color: '#f9e4a6',
    location: 'Scattered throughout epithelium',
    shape: 'Flask-shaped with small dense granules at base',
    functions: [
      'Secretes gut hormones (GLP-1, serotonin)',
      'Regulates appetite and satiety',
      'Controls digestive motility',
      'Communicates with nervous system'
    ],
    funFact: 'The gut contains more serotonin than the brain - 95% is made by these cells!'
  },
  {
    id: 'stem',
    name: 'Intestinal Stem Cell',
    shapeType: 'stem',
    color: '#c9daf8',
    location: 'Crypt base (between Paneth cells)',
    shape: 'Small, wedge-shaped with large nucleus',
    functions: [
      'Regenerates entire epithelium',
      'Divides to produce all cell types',
      'Self-renews continuously',
      'Maintains tissue homeostasis'
    ],
    funFact: 'These cells replace the entire intestinal lining every 3-5 days!'
  },
  {
    id: 'tuft',
    name: 'Tuft Cell (Brush Cell)',
    shapeType: 'tuft',
    color: '#f8c9d4',
    location: 'Scattered in epithelium',
    shape: 'Flask-shaped with distinctive apical tuft of microvilli',
    functions: [
      'Detects parasites and bacteria',
      'Initiates type 2 immune responses',
      'Senses bitter/umami tastes',
      'Releases signaling molecules'
    ],
    funFact: 'Tuft cells are chemosensory "lookouts" that can taste danger in your gut!'
  }
];

export const getRandomCells = (count, exclude = []) => {
  const available = intestinalCells.filter(c => !exclude.includes(c.id));
  const shuffled = [...available].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

export const getCellById = (id) => intestinalCells.find(c => c.id === id);