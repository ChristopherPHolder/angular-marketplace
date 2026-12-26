import type { Client } from './client';

/** Negative when it is over. */
export function daysUntilRenewal(
  { renewsAt }: Client,
  now = new Date(),
): number {
  return Math.ceil((Date.parse(renewsAt) - now.getTime()) / 86_400_000);
}

/** Close to its limits, and there is something larger. */
export function needsLargerPackage({
  usage,
  package: current,
}: Client): boolean {
  return usage >= 90 && current !== 'enterprise';
}
