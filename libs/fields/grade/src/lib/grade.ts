import { AttributeDefinition } from '@marketplace/core/catalog/util';

/** Scales many labels have: appliances, older appliances and buildings. */
export const SCALES: Readonly<Record<string, readonly string[]>> = {
  'A to G': ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
  'A+++ to D': ['A+++', 'A++', 'A+', 'A', 'B', 'C', 'D'],
  'A+ to H': ['A+', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
};

/** Whether it is drawn from green to red, as on an energy label. */
export function hasColours(settings: unknown): boolean {
  return partsOf(settings)['coloured'] === true;
}

export function readGrade(value: unknown): string | undefined {
  return typeof value === 'number' ? String(value) : textIn(value);
}

/** The scale of the market from best to worst, or one that fits a label or used things. */
export function scaleOf({
  options,
  settings,
}: Pick<AttributeDefinition, 'options' | 'settings'>): readonly string[] {
  if (options?.length) return options;
  return hasColours(settings)
    ? SCALES['A to G']
    : ['New', 'Like new', 'Very good', 'Good', 'Fair'];
}

/** As it stands on the scale, however it was written: `a++` is `A++`. */
export function gradeOn(
  scale: readonly string[],
  grade: string | undefined,
): string | undefined {
  const plain = grade?.toLowerCase();
  return scale.find((one) => one.toLowerCase() === plain) ?? grade;
}

/** How far down the scale a grade is, from 0 for the best to 1. Not for unknown ones. */
export function depthOf(
  grade: string,
  scale: readonly string[],
): number | undefined {
  const place = scale.indexOf(grade);
  if (place < 0) return undefined;
  return scale.length > 1 ? place / (scale.length - 1) : 0;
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
