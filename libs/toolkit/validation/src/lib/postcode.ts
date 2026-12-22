import { Checked, accept, refuse } from './checked';

export type PostcodeProblem = 'empty' | 'wrong-shape';

/** The shape by country, and how to write it with the usual space or dash. */
const SHAPES: Readonly<Record<string, readonly [RegExp, string]>> = {
  AT: [/^(\d{4})$/, '$1'],
  AU: [/^(\d{4})$/, '$1'],
  BE: [/^(\d{4})$/, '$1'],
  CA: [/^([A-Z]\d[A-Z])(\d[A-Z]\d)$/, '$1 $2'],
  CH: [/^(\d{4})$/, '$1'],
  CZ: [/^(\d{3})(\d{2})$/, '$1 $2'],
  DE: [/^(\d{5})$/, '$1'],
  DK: [/^(\d{4})$/, '$1'],
  ES: [/^(\d{5})$/, '$1'],
  FR: [/^(\d{5})$/, '$1'],
  GB: [/^([A-Z]{1,2}\d[A-Z\d]?)(\d[A-Z]{2})$/, '$1 $2'],
  IT: [/^(\d{5})$/, '$1'],
  NL: [/^([1-9]\d{3})([A-Z]{2})$/, '$1 $2'],
  PL: [/^(\d{2})(\d{3})$/, '$1-$2'],
  PT: [/^(\d{4})(\d{3})$/, '$1-$2'],
  SE: [/^(\d{3})(\d{2})$/, '$1 $2'],
  US: [/^(\d{5})(\d{4})?$/, '$1-$2'],
};

/**
 * Gives it the way the country writes it. A country that isn't listed accepts
 * anything, even nothing: about sixty countries have no postcodes.
 *
 * @param country ISO 3166, such as `AT`
 */
export function checkPostcode(
  text: string,
  country: string,
): Checked<PostcodeProblem> {
  const shape = SHAPES[country];
  if (!shape) return accept(text.trim());
  const compact = text.replace(/[\s-]/g, '').toUpperCase();
  if (!compact) return refuse('empty');
  const [pattern, written] = shape;
  return pattern.test(compact)
    ? accept(compact.replace(pattern, written).replace(/-$/, ''))
    : refuse('wrong-shape');
}
