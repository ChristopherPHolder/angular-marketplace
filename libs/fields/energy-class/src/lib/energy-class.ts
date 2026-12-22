import { AttributeDefinition } from '@marketplace/core/catalog/util';

/** The scales on labels: appliances, older appliances and buildings. */
export const SCALES: Readonly<Record<string, readonly string[]>> = {
  'A to G': ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
  'A+++ to D': ['A+++', 'A++', 'A+', 'A', 'B', 'C', 'D'],
  'A+ to H': ['A+', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
};

/** From best to worst. Appliances have A to G unless the market says otherwise. */
export function classesOf({
  options,
}: Pick<AttributeDefinition, 'options'>): readonly string[] {
  return options?.length ? options : SCALES['A to G'];
}

/** A letter and at most three plusses: `a++` is `A++`. */
export function readEnergyClass(value: unknown): string | undefined {
  const letter = textIn(value)?.toUpperCase();
  return letter && /^[A-H]\+{0,3}$/.test(letter) ? letter : undefined;
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
