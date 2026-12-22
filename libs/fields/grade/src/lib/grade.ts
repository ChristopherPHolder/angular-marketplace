import { AttributeDefinition } from '@marketplace/core/catalog/util';

export function readGrade(value: unknown): string | undefined {
  return typeof value === 'number' ? String(value) : textIn(value);
}

/** The scale of the market from best to worst, or one that fits used things. */
export function scaleOf({
  options,
}: Pick<AttributeDefinition, 'options'>): readonly string[] {
  return options?.length
    ? options
    : ['New', 'Like new', 'Very good', 'Good', 'Fair'];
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

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
