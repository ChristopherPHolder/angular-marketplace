import { TransportChoice } from './transport-choice';

export type LoadGuess = Pick<TransportChoice, 'kilograms' | 'canRoll'>;

const HEAVIEST = 40_000;
/** What somebody can carry, when nobody says how heavy it is. */
const USUAL: LoadGuess = { kilograms: 25, canRoll: false };
const USUAL_VEHICLE = 1400;

/**
 * How heavy something on sale probably is, from what its page says about it.
 * `undefined` for what stays where it is, such as a home.
 */
export function guessLoad(
  attributes: Readonly<Record<string, unknown>>,
): LoadGuess | undefined {
  if ('rooms' in attributes || 'living-area' in attributes) return undefined;
  const canRoll = ['mileage', 'operating-hours', 'engine'].some(
    (name) => name in attributes,
  );
  const weight = attributes['weight'];
  if (typeof weight === 'number' && weight > 0) {
    return { kilograms: Math.min(HEAVIEST, Math.ceil(weight)), canRoll };
  }
  return canRoll ? { kilograms: USUAL_VEHICLE, canRoll } : USUAL;
}
