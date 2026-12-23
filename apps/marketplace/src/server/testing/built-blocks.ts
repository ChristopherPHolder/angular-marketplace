import { areas } from '../../app/registry/areas';

const all = await Promise.all(areas.map((area) => area.loadBlocks()));

/** The pages and widgets that are built, from every area. */
export const blocks = {
  pages: all.flatMap(({ pages }) => pages),
  widgets: all.flatMap(({ widgets }) => widgets),
};

/** What can be chosen about each widget. */
export const widgetSettings = Object.assign(
  {},
  ...all.map((one) => one.widgetSettings),
) as (typeof all)[number]['widgetSettings'];
