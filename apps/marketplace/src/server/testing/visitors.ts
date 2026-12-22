import { domains } from '../registry/domains';
import { Visitor } from '../session/visitor';

/** Somebody signed in, with exactly these permissions. */
export function visitorWith(
  id: string,
  ...permissions: readonly string[]
): Visitor {
  return {
    session: {
      id: `session of ${id}`,
      person: { id, name: id },
      signedInAt: undefined,
      until: Infinity,
      confirmedUntil: 0,
    },
    user: { id, name: id, permissions },
  };
}

export const planPermissions: ReadonlySet<string> = new Set(
  domains.flatMap(({ view, manage }) => [view, manage]),
);
