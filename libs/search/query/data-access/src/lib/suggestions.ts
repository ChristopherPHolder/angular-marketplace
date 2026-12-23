import { ResourceRef, inject, resource } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import { MarketStore, text } from '@marketplace/core/configuration/util';

/**
 * What others look for that starts with a text, from the search engine. Loads
 * nothing while the text is empty. Call it where `inject()` works.
 */
export function suggestionsFor(
  text: () => string,
): ResourceRef<readonly string[] | undefined> {
  const api = inject(ApiClient);
  const { market } = inject(MarketStore).configuration();
  return resource({
    params: () => text().trim() || undefined,
    loader: ({ params }) =>
      api.get<readonly string[]>(`markets/${market}/suggestions`, {
        text: params,
      }),
  });
}
