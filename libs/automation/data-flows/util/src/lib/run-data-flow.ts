/** One row on its way from a source to a destination. */
export type FlowRow = Readonly<Record<string, string | number>>;

/** What happens to the rows between the two ends. */
export type FlowStep =
  | { readonly kind: 'rename'; readonly from: string; readonly to: string }
  | { readonly kind: 'keep'; readonly field: string; readonly equals: string }
  | { readonly kind: 'require'; readonly field: string }
  | { readonly kind: 'once'; readonly field: string };

/** A row that didn't arrive, and the step that held it back, counted from 1. */
export interface HeldRow {
  readonly row: FlowRow;
  readonly step: number;
}

export interface FlowResult {
  readonly rows: readonly FlowRow[];
  readonly held: readonly HeldRow[];
}

const isMissing = (value: string | number | undefined) =>
  value === undefined || String(value).trim() === '';

function rename(row: FlowRow, from: string, to: string): FlowRow {
  if (!(from in row)) return row;
  const { [from]: value, ...rest } = row;
  return { ...rest, [to]: value };
}

/** Takes the rows through the steps, one after the other. */
export function runDataFlow(
  rows: readonly FlowRow[],
  steps: readonly FlowStep[],
): FlowResult {
  let current = rows;
  const held: HeldRow[] = [];
  steps.forEach((step, index) => {
    if (step.kind === 'rename') {
      current = current.map((row) => rename(row, step.from, step.to));
      return;
    }
    const seen = new Set<string>();
    current = current.filter((row) => {
      const value = row[step.field];
      const passes =
        step.kind === 'keep'
          ? String(value) === step.equals
          : step.kind === 'require'
            ? !isMissing(value)
            : !seen.has(String(value));
      seen.add(String(value));
      if (!passes) held.push({ row, step: index + 1 });
      return passes;
    });
  });
  return { rows: current, held };
}
