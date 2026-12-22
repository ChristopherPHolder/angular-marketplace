import {
  Options,
  Section,
  WidgetPlacement,
} from '@marketplace/core/configuration/util';

/** Pages by the names the areas use. */
export const LANDING = 'discovery/landing/landing';
export const RESULTS = 'search/results/results';
export const DETAILS = 'listing/details/listing-details';

type Placed = string | WidgetPlacement;

/** One section: `section('even-grid', ['blocks/showcases/seller-grid'], { minWidth: 200 })`. */
export function section(
  arrange: string,
  widgets: readonly Placed[],
  options?: Options,
): Section {
  return {
    arrange,
    ...(options ? { options } : {}),
    widgets: widgets.map((one) =>
      typeof one === 'string' ? { widget: one } : one,
    ),
  };
}

export function widget(
  name: string,
  options?: Options,
  rest: Omit<WidgetPlacement, 'widget' | 'options'> = {},
): WidgetPlacement {
  return { widget: name, ...(options ? { options } : {}), ...rest };
}

/** A widget inside tabs or an accordion, with the name on its tab. */
export const labelled = (
  label: string,
  name: string,
  options?: Options,
): WidgetPlacement => widget(name, options, { label });
