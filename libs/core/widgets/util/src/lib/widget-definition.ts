import { Type } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';

/** What the app knows about a widget before loading it. */
export interface WidgetDefinition {
  /** Where it lives: `<area>/<domain>/<widget>`. */
  readonly name: string;
  readonly load: () => Promise<Type<unknown> | WidgetPreset>;
}

/** A widget without code of its own: another one, with these options unless a placement has others. */
export interface WidgetPreset {
  /** The name of the other one. */
  readonly like: string;
  readonly options: Options;
}

/** By `<domain>/<widget>` of the area they belong to. */
export type WidgetPresets = Readonly<Record<string, WidgetPreset>>;

/** For the list of an area, where the others say what to download. */
export const loadsOf = (
  presets: WidgetPresets,
): Readonly<Record<string, () => Promise<WidgetPreset>>> =>
  Object.fromEntries(
    Object.entries(presets).map(([name, preset]) => [name, async () => preset]),
  );

export const isPreset = (
  loaded: Type<unknown> | WidgetPreset,
): loaded is WidgetPreset => 'like' in loaded;

/** What the page is about, such as `{ listingId: 'demo:12' }`. */
export type PageContext = Readonly<Record<string, string>>;

/** The domain a widget belongs to, which a market can switch off. */
export function moduleOf(widget: string): string {
  return widget.split('/').slice(0, 2).join('/');
}
