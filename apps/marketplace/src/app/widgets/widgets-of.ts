import { WidgetDefinition } from '@marketplace/core/widgets/util';

/** Where each widget of an area comes from, by `<domain>/<widget>`. */
export type WidgetLoads = Readonly<Record<string, WidgetDefinition['load']>>;

/**
 * The app has to know the name of every widget, but a market shows a few of
 * them. So where they come from is a list per area, downloaded with the first
 * widget that is needed from there.
 */
export function widgetsOf(
  area: string,
  names: Readonly<Record<string, readonly string[]>>,
  loads: () => Promise<WidgetLoads>,
): readonly WidgetDefinition[] {
  return Object.entries(names).flatMap(([domain, widgets]) =>
    widgets.map((widget) => ({
      name: `${area}/${domain}/${widget}`,
      load: async () => (await loads())[`${domain}/${widget}`](),
    })),
  );
}
