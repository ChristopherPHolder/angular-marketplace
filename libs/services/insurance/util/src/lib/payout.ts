import { Risk } from './covers';
import { InsuranceChoice, coverNamed } from './insurance-choice';

/** Who pays what when something happens. */
export interface Payout {
  readonly isCovered: boolean;
  /** What comes from the insurance. */
  readonly pays: number;
  /** What stays with whoever is insured. */
  readonly own: number;
}

/**
 * What an insurance pays for one damage: never more than the thing is worth, and
 * without the part somebody chose to pay themselves.
 */
export function payoutFor(
  choice: InsuranceChoice,
  risk: Risk,
  cost: number,
): Payout {
  const isCovered = coverNamed(choice.cover).includes.includes(risk);
  const pays = isCovered
    ? Math.max(0, Math.min(cost, choice.worth) - choice.excess)
    : 0;
  return { isCovered, pays, own: cost - pays };
}

/** Something that happened, and what came of it. */
export interface Damage {
  readonly id: string;
  readonly risk: Risk;
  /** A day, such as `2026-03-09`. */
  readonly happenedOn: string;
  readonly cost: number;
  readonly text: string;
  readonly pays: number;
}

/** An insurance somebody has. */
export interface Policy {
  readonly choice: InsuranceChoice;
  readonly damages: readonly Damage[];
}
