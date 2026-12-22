import { inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';

/**
 * Our pipes run at every check, because the market or its language can change
 * while the value stays the same. This keeps the last result, so a check without
 * changes costs a few comparisons.
 */
export function writeOnce<Inputs extends readonly unknown[]>(
  write: (texts: Texts, ...inputs: Inputs) => string,
): (...inputs: Inputs) => string {
  const texts = inject(Texts);
  let last: Inputs | undefined;
  let language: string | undefined;
  let written = '';

  return (...inputs) => {
    // Reading the signal also makes Angular check the template when it changes.
    const now = texts.language();
    if (
      !last ||
      now !== language ||
      inputs.some((one, i) => one !== last?.[i])
    ) {
      written = write(texts, ...inputs);
      last = inputs;
      language = now;
    }
    return written;
  };
}
