import {
  AttributeDefinition,
  Options,
  Section,
  WidgetPlacement,
} from '@marketplace/core/configuration/util';

type More = Omit<AttributeDefinition, 'name' | 'label' | 'type'>;

/** One question in a catalog. `type` is one of the libraries in `fields/`. */
export const attribute = (
  name: string,
  label: string,
  type: string,
  more: More = {},
): AttributeDefinition => ({ name, label, type, ...more });

/** One column of a table. Without a type it holds words. */
export interface Column {
  readonly name: string;
  readonly label: string;
  readonly type?: 'text' | 'number' | 'date' | 'yes-no';
  readonly unit?: string;
  readonly options?: readonly string[];
  readonly required?: boolean;
}

/** A question sellers answer with as many lines as they like. */
export const table = (
  name: string,
  label: string,
  columns: readonly Column[],
  { settings, ...more }: More = {},
): AttributeDefinition =>
  attribute(name, label, 'table', {
    ...more,
    settings: { ...settings, columns },
  });

/** A widget of `libs/product`, such as `scales/level`. */
export const shown = (
  widget: string,
  options: Options = {},
  design?: string,
): WidgetPlacement => ({
  widget: `product/${widget}`,
  options,
  ...(design && { design }),
});

/** Widgets below each other, each as wide as the page has room for. */
export const below = (...widgets: readonly WidgetPlacement[]): Section => ({
  arrange: 'stack',
  widgets,
});

/** Small widgets of different heights, in as many columns as there is room for. */
export const beside = (...widgets: readonly WidgetPlacement[]): Section => ({
  arrange: 'masonry',
  options: { gap: 'large', onPhone: 'stack' },
  widgets,
});
