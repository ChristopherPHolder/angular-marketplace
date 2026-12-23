import {
  ACCOUNTS,
  COLLEAGUES,
  WorldAccount,
} from '@marketplace/sources/made-up/world';

/** Somebody to try the demo as. */
export type DemoPerson = WorldAccount & { readonly isShared?: boolean };

/** The first three people of every market in the demo, with the same ids there. */
export const DEMO_PEOPLE: readonly DemoPerson[] = ACCOUNTS;

/** With those nobody suggests on the sign-in page, because Noor may do the same. */
export const EVERYBODY_WITH_A_PART: readonly DemoPerson[] = [
  ...DEMO_PEOPLE,
  ...COLLEAGUES,
];

export function demoPerson(id: string): DemoPerson | undefined {
  return EVERYBODY_WITH_A_PART.find((one) => one.id === id);
}
