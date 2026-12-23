/** How many listings can be live at once on the plan everybody starts with. */
export const LISTINGS_IN_PLAN = 50;

/** How many more listings fit into the plan. */
export function placesLeft(live: number, inPlan = LISTINGS_IN_PLAN): number {
  return Math.max(0, inPlan - live);
}
