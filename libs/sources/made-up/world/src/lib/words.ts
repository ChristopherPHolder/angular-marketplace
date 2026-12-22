import type { Motif } from './goods';
import type { InEveryLanguage } from './languages';

/** What sellers fill in where a market leaves it to them. */
export interface Words {
  readonly colors: readonly string[];
  readonly grades: readonly string[];
  readonly tags: readonly string[];
  readonly short: readonly string[];
  readonly long: readonly string[];
  readonly certificates: readonly string[];
  readonly fabrics: readonly string[];
  readonly materials: Partial<Record<Motif, readonly string[]>>;
  /** What a category holds, apart from kinds. */
  readonly moods: readonly string[];
}

export const WORDS: InEveryLanguage<Words> = {
  en: {
    colors: [
      'Black',
      'White',
      'Navy',
      'Forest green',
      'Sand',
      'Rust',
      'Silver',
    ],
    grades: ['New', 'Like new', 'Very good', 'Good', 'Acceptable'],
    tags: [
      'Checked',
      'Rare',
      'From one owner',
      'Ready today',
      'Handmade',
      'Vintage',
    ],
    short: [
      'As described',
      'On request',
      'Complete',
      'With papers',
      'Original',
    ],
    long: [
      'Used with care and always kept dry.',
      'Small marks of use, all of them in the pictures.',
      'Checked last month. Everything works as it should.',
    ],
    certificates: ['Checked by hand', 'Safe for children', 'Fair work'],
    fabrics: ['Cotton', 'Linen', 'Wool', 'Recycled polyester'],
    materials: {
      shoe: ['Leather', 'Suede', 'Mesh', 'Recycled rubber'],
      bag: ['Leather', 'Canvas', 'Nylon'],
      chair: ['Oak', 'Steel', 'Wool', 'Beech'],
      house: ['Brick', 'Timber', 'Concrete', 'Glass'],
      ring: ['Gold', 'Silver', 'Platinum'],
      watch: ['Steel', 'Leather', 'Titanium'],
      bicycle: ['Steel', 'Aluminium', 'Carbon'],
    },
    moods: [
      'New in',
      'Nearly new',
      'Under repair',
      'Rare finds',
      'From professionals',
      'Last chance',
    ],
  },
  de: {
    colors: [
      'Schwarz',
      'Weiß',
      'Marineblau',
      'Waldgrün',
      'Sand',
      'Rost',
      'Silber',
    ],
    grades: ['Neu', 'Wie neu', 'Sehr gut', 'Gut', 'Akzeptabel'],
    tags: [
      'Geprüft',
      'Selten',
      'Aus erster Hand',
      'Heute bereit',
      'Handgemacht',
      'Vintage',
    ],
    short: [
      'Wie beschrieben',
      'Auf Anfrage',
      'Vollständig',
      'Mit Papieren',
      'Original',
    ],
    long: [
      'Sorgsam benutzt und immer trocken gelagert.',
      'Kleine Gebrauchsspuren, alle auf den Bildern zu sehen.',
      'Letzten Monat geprüft. Alles funktioniert, wie es soll.',
    ],
    certificates: ['Von Hand geprüft', 'Sicher für Kinder', 'Faire Arbeit'],
    fabrics: ['Baumwolle', 'Leinen', 'Wolle', 'Recyceltes Polyester'],
    materials: {
      shoe: ['Leder', 'Wildleder', 'Mesh', 'Recycelter Gummi'],
      bag: ['Leder', 'Canvas', 'Nylon'],
      chair: ['Eiche', 'Stahl', 'Wolle', 'Buche'],
      house: ['Ziegel', 'Holz', 'Beton', 'Glas'],
      ring: ['Gold', 'Silber', 'Platin'],
      watch: ['Stahl', 'Leder', 'Titan'],
      bicycle: ['Stahl', 'Aluminium', 'Carbon'],
    },
    moods: [
      'Neu eingetroffen',
      'Fast neu',
      'In Reparatur',
      'Seltene Funde',
      'Von Profis',
      'Letzte Gelegenheit',
    ],
  },
  es: {
    colors: [
      'Negro',
      'Blanco',
      'Azul marino',
      'Verde bosque',
      'Arena',
      'Óxido',
      'Plata',
    ],
    grades: ['Nuevo', 'Como nuevo', 'Muy bueno', 'Bueno', 'Aceptable'],
    tags: [
      'Revisado',
      'Raro',
      'De un solo dueño',
      'Listo hoy',
      'Hecho a mano',
      'Vintage',
    ],
    short: [
      'Como se describe',
      'A petición',
      'Completo',
      'Con papeles',
      'Original',
    ],
    long: [
      'Usado con cuidado y guardado siempre en seco.',
      'Pequeñas marcas de uso, todas en las fotos.',
      'Revisado el mes pasado. Todo funciona como debe.',
    ],
    certificates: ['Revisado a mano', 'Seguro para niños', 'Trabajo justo'],
    fabrics: ['Algodón', 'Lino', 'Lana', 'Poliéster reciclado'],
    materials: {
      shoe: ['Cuero', 'Ante', 'Malla', 'Caucho reciclado'],
      bag: ['Cuero', 'Lona', 'Nailon'],
      chair: ['Roble', 'Acero', 'Lana', 'Haya'],
      house: ['Ladrillo', 'Madera', 'Hormigón', 'Vidrio'],
      ring: ['Oro', 'Plata', 'Platino'],
      watch: ['Acero', 'Cuero', 'Titanio'],
      bicycle: ['Acero', 'Aluminio', 'Carbono'],
    },
    moods: [
      'Recién llegados',
      'Casi nuevos',
      'En reparación',
      'Hallazgos raros',
      'De profesionales',
      'Última oportunidad',
    ],
  },
};

/** One of what a category holds, by the name of the category. */
export const ONE_OF: Readonly<Record<string, string>> = {
  Seating: 'Chair',
  Tables: 'Table',
  Storage: 'Cupboard',
  Beds: 'Bed',
  Desks: 'Desk',
  Outdoor: 'Garden chair',
  'Floor lamps': 'Floor lamp',
  'Table lamps': 'Table lamp',
  Rugs: 'Rug',
  Mirrors: 'Mirror',
  Paintings: 'Painting',
  Prints: 'Print',
  Sculpture: 'Sculpture',
  Photographs: 'Photograph',
  Drawings: 'Drawing',
  'Dry goods': 'Pasta',
  Dairy: 'Cheese',
  Fresh: 'Tomatoes',
  Drinks: 'Apple juice',
  Frozen: 'Peas',
  Arados: 'Arado',
  Sembradoras: 'Sembradora',
  Remolques: 'Remolque',
  Empacadoras: 'Empacadora',
};

/** Who does it, by the name of the category. */
export const WHO_DOES: Readonly<Record<string, string>> = {
  Painting: 'Painter',
  Plumbing: 'Plumber',
  Electrics: 'Electrician',
  Garden: 'Gardener',
  Moving: 'Mover',
  Cleaning: 'Cleaner',
};

/** What somebody learns in a course, by the name of the category. */
export const LEARNING: Readonly<Record<string, string>> = {
  Repair: 'Repairing things',
  Garden: 'Gardening',
};
