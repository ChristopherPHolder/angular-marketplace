import { ACCOUNTS, WorldAccount } from '@marketplace/sources/made-up/world';

/** Somebody to try the demo as. */
export type DemoPerson = WorldAccount & { readonly isShared?: boolean };

/** The first three people of every market in the demo, with the same ids there. */
export const DEMO_PEOPLE: readonly DemoPerson[] = ACCOUNTS;

export function demoPerson(id: string): DemoPerson | undefined {
  return DEMO_PEOPLE.find((one) => one.id === id);
}
