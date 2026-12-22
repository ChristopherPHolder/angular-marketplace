/** Some sources send "true" or 1. Anything else isn't an answer. */
export function readYesOrNo(value: unknown): boolean | undefined {
  if (value === true || value === 'true' || value === 1) return true;
  if (value === false || value === 'false' || value === 0) return false;
  return undefined;
}
