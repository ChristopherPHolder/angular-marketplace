/**
 * What came out of a check: the value, cleaned up and ready to store, or the
 * reason it was refused. The reason is a name and not a text, because the
 * market writes the text.
 */
export type Checked<Reason extends string, Value = string> =
  | { readonly valid: true; readonly value: Value }
  | { readonly valid: false; readonly reason: Reason };

export function accept<Value>(value: Value) {
  return { valid: true, value } as const;
}

export function refuse<const Reason extends string>(reason: Reason) {
  return { valid: false, reason } as const;
}
