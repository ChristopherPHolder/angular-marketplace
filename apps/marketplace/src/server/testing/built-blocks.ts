import { WidgetPreset, withPreset } from '@marketplace/core/widgets/util';
import { areas } from '../../app/registry/areas';

const all = await Promise.all(areas.map((area) => area.loadBlocks()));

/** The pages and widgets that are built, from every area. */
export const blocks = {
  pages: all.flatMap(({ pages }) => pages),
  widgets: all.flatMap(({ widgets }) => widgets),
};

type Settings = (typeof all)[number]['widgetSettings'];

const own: Settings = Object.assign(
  {},
  ...all.map((one) => one.widgetSettings),
);

/** Every widget that is another one with options of its own. */
export const presets = await Promise.all(
  areas
    .flatMap(({ widgets }) => widgets)
    .filter(({ name }) => blocks.widgets.find((one) => one.name === name)?.like)
    .map(async ({ name, load }) => ({
      name,
      ...((await load()) as WidgetPreset),
    })),
);

/** What can be chosen about each widget. */
export const widgetSettings: Settings = {
  ...own,
  ...Object.fromEntries(
    presets.map(({ name, like, options }) => [
      name,
      async () => withPreset(await own[like](), options),
    ]),
  ),
};
