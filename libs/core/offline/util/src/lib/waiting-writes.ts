/**
 * A change that can be sent later. Only `PUT` and `DELETE`: when the connection
 * drops, nobody knows whether a request arrived, and only these two may safely
 * arrive twice. Sending an offer again could mean making two.
 */
export type OfflineWrite =
  | {
      readonly method: 'PUT';
      readonly path: string;
      readonly body?: unknown;
    }
  | { readonly method: 'DELETE'; readonly path: string };

/**
 * Adds a change to the ones that wait. Setting the same thing again replaces
 * the older change, so only what somebody chose last is sent.
 */
export function addWrite(
  waiting: readonly OfflineWrite[],
  write: OfflineWrite,
): readonly OfflineWrite[] {
  return [...waiting.filter(({ path }) => path !== write.path), write];
}
