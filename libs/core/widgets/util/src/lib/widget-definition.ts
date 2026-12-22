import { Type } from '@angular/core';

/** What the app knows about a widget before loading it. */
export interface WidgetDefinition {
  /** Where it lives: `<area>/<domain>/<widget>`. */
  readonly name: string;
  readonly load: () => Promise<Type<unknown>>;
}

/** What the page is about, such as `{ listingId: 'demo:12' }`. */
export type PageContext = Readonly<Record<string, string>>;

/** The domain a widget belongs to, which a market can switch off. */
export function moduleOf(widget: string): string {
  return widget.split('/').slice(0, 2).join('/');
}
