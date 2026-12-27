import { Context } from 'effect';

/**
 * Whether this server is still there after it has answered. One that is built
 * for a single request isn't: nothing it starts for later would ever happen,
 * and nobody can keep a connection to it open.
 */
export const StaysUp = Context.Reference<boolean>(
  'marketplace/server/http/StaysUp',
  { defaultValue: () => true },
);
