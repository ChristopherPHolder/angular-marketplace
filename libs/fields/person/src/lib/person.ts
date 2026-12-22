/** Somebody who made it, wrote it or plays in it. */
export interface Person {
  readonly name: string;
  /** Such as "Author". */
  readonly role?: string;
  /** The address of a picture. */
  readonly photo?: string;
}

export function readPerson(value: unknown): Person | undefined {
  const { name, role, photo } = partsOf(
    typeof value === 'string' ? { name: value } : value,
  );
  const known = textIn(name);
  if (!known) return undefined;
  const does = textIn(role);
  const picture = textIn(photo);
  return {
    name: known,
    ...(does ? { role: does } : {}),
    ...(picture ? { photo: picture } : {}),
  };
}

/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
