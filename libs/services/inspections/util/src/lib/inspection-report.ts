/** What an inspector stood in front of, so a drawing can show where it is. */
export type Outline = 'vehicle' | 'home' | 'item';

/** How soon something has to be repaired. */
export type Urgency = 'now' | 'soon' | 'watch';

export const URGENCIES: readonly {
  readonly value: Urgency;
  readonly label: string;
  readonly tone: 'danger' | 'warning' | 'neutral';
}[] = [
  { value: 'now', label: 'Repair it first', tone: 'danger' },
  { value: 'soon', label: 'Within a year', tone: 'warning' },
  { value: 'watch', label: 'Keep an eye on it', tone: 'neutral' },
];

/** Something an inspector found, and where. */
export interface Finding {
  readonly id: string;
  readonly title: string;
  readonly text: string;
  readonly urgency: Urgency;
  /** From the left and from the top of the drawing, in percent. */
  readonly at: { readonly x: number; readonly y: number };
  /** What a repair would cost. */
  readonly cost: number;
}

export interface CheckedPart {
  readonly label: string;
  /** From 1 for broken to 5 for as good as new. */
  readonly grade: 1 | 2 | 3 | 4 | 5;
}

export interface InspectionReport {
  readonly inspector: string;
  readonly inspectedAt: string;
  readonly outline: Outline;
  readonly summary: string;
  readonly parts: readonly CheckedPart[];
  readonly findings: readonly Finding[];
}

/** What a report says about money. */
export interface RepairCosts {
  readonly now: number;
  readonly soon: number;
}

export function repairCosts({
  findings,
}: Pick<InspectionReport, 'findings'>): RepairCosts {
  const costOf = (urgency: Urgency) =>
    findings
      .filter((finding) => finding.urgency === urgency)
      .reduce((sum, { cost }) => sum + cost, 0);
  return { now: costOf('now'), soon: costOf('soon') };
}

/** Half of what comes later is still worth talking about. */
const SHARE_OF_LATER = 0.5;

/**
 * A price somebody could offer after the report: what has to be repaired first
 * comes off, and half of what follows within a year. Never less than half the
 * price, because then it is better to walk away.
 */
export function fairPrice(price: number, costs: RepairCosts): number {
  const fair = price - costs.now - costs.soon * SHARE_OF_LATER;
  const step = price >= 1000 ? 10 : 1;
  return Math.max(Math.round(price / 2), Math.round(fair / step) * step);
}

/** The most urgent first, and the most expensive first among them. */
export function sortFindings(findings: readonly Finding[]): readonly Finding[] {
  const order = (finding: Finding) =>
    URGENCIES.findIndex(({ value }) => value === finding.urgency);
  return findings.toSorted(
    (one, other) => order(one) - order(other) || other.cost - one.cost,
  );
}
