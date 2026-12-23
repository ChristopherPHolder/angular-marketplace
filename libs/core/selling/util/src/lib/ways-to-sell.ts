import { SellingRules, WayToSell } from '@marketplace/core/configuration/util';

/**
 * Whether a seller can choose this way for a kind of listing. A market that
 * says nothing about its ways leaves all of them open.
 */
export function canSellThisWay(
  { ways }: SellingRules,
  way: string,
  kind?: string,
): boolean {
  if (!ways) return true;
  const rules: WayToSell | undefined = ways[way];
  if (!rules) return false;
  return !rules.kinds || kind === undefined || rules.kinds.includes(kind);
}

/** What is left of all the app knows, in the same order. */
export const waysFor = <Way extends string>(
  rules: SellingRules,
  known: readonly Way[],
  kind?: string,
): readonly Way[] => known.filter((way) => canSellThisWay(rules, way, kind));

/** When something that starts now is over, if it ends by itself. */
export function endOf(
  { ways }: SellingRules,
  way: string,
  start: Date,
): Date | undefined {
  const days = ways?.[way]?.days;
  return days ? new Date(start.getTime() + days * 86_400_000) : undefined;
}
