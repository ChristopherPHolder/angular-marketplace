/** One line of “Recommendation rules”. */
export interface RecommendationRulesRow {
  readonly id: string;
  readonly rule: string;
  readonly shown: string;
  readonly shows: string;
  readonly clicks: number;
  readonly active: boolean;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readRecommendationRulesRows(
  kept: unknown,
): readonly RecommendationRulesRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isRecommendationRulesRow) : [];
}

function isRecommendationRulesRow(row: unknown): row is RecommendationRulesRow {
  const { id, rule } = (row ?? {}) as Partial<RecommendationRulesRow>;
  return typeof id === 'string' && typeof rule === 'string';
}
