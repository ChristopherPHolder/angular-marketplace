/** What has to be on food, in the order in which it has to be there. */
export interface NutritionTable {
  /** What the numbers are for, such as "100 g" or "100 ml". */
  readonly per: string;
  /** In kilocalories. */
  readonly energy: number;
  /** In grams, as all others. */
  readonly fat?: number;
  readonly saturates?: number;
  readonly carbohydrates?: number;
  readonly sugars?: number;
  readonly fibre?: number;
  readonly protein?: number;
  readonly salt?: number;
}

export type Nutrient = Exclude<keyof NutritionTable, 'per' | 'energy'>;

/** `within` is part of the one before it. */
export const NUTRIENTS: readonly {
  readonly name: Nutrient;
  readonly label: string;
  readonly within?: boolean;
}[] = [
  { name: 'fat', label: 'Fat' },
  { name: 'saturates', label: 'of which saturates', within: true },
  { name: 'carbohydrates', label: 'Carbohydrates' },
  { name: 'sugars', label: 'of which sugars', within: true },
  { name: 'fibre', label: 'Fibre' },
  { name: 'protein', label: 'Protein' },
  { name: 'salt', label: 'Salt' },
];

/** What an adult needs in a day, by EU regulation 1169/2011. */
export const DAILY_NEED: Readonly<
  Partial<Record<Nutrient | 'energy', number>>
> = {
  energy: 2000,
  fat: 70,
  saturates: 20,
  carbohydrates: 260,
  sugars: 90,
  protein: 50,
  salt: 6,
};

export function readNutritionTable(value: unknown): NutritionTable | undefined {
  const parts = partsOf(value);
  const energy = readAmount(parts['energy']);
  if (energy === undefined) return undefined;
  const amounts = NUTRIENTS.flatMap(({ name }) => {
    const amount = readAmount(parts[name]);
    return amount === undefined ? [] : [[name, amount]];
  });
  return {
    per: textIn(parts['per']) ?? '100 g',
    energy,
    ...Object.fromEntries(amounts),
  };
}

function readAmount(value: unknown): number | undefined {
  const amount = finite(value);
  return amount !== undefined && amount >= 0 ? amount : undefined;
}

/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}

function finite(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value)
    ? value
    : undefined;
}
