import { TestBed } from '@angular/core/testing';
import { AreaBlocks } from '@marketplace/core/areas/util';
import { defineOptions, wholeNumber } from '@marketplace/core/layout/util';
import { BuildingBlocks } from './building-blocks';
import { provideBuildingBlocks } from './registered-blocks';

describe(provideBuildingBlocks, () => {
  it('puts together what the areas have and what belongs to none', async () => {
    const { widgets, layouts } = await setup().all();

    expect(widgets.map(({ name }) => name)).toEqual([
      'orders/history/latest-order',
      'search/query/suggestions',
    ]);
    expect(layouts).toEqual([
      { kind: 'arrangement', name: 'columns', label: 'Columns' },
    ]);
  });

  it('asks only the area a widget is from', async () => {
    const loaded: string[] = [];
    const blocks = setup((area) => loaded.push(area));

    await expect(
      blocks.widgetSettings('orders/history/latest-order'),
    ).resolves.toBe(undefined);
    await expect(blocks.widgetSettings('nobody/has/this')).resolves.toBe(
      undefined,
    );

    expect(loaded).toEqual(['orders']);
  });

  it('knows what can be chosen about a layout', async () => {
    const blocks = setup();

    expect(await blocks.layoutOptions('arrangement', 'columns')).toBe(COLUMNS);
    expect(await blocks.layoutOptions('frame', 'columns')).toBe(undefined);
  });

  const COLUMNS = defineOptions({
    columns: wholeNumber({ standard: 2, min: 1, max: 4 }, 'Columns'),
  });

  function setup(onLoad: (area: string) => void = () => undefined) {
    const area = (path: string, widget: string) => ({
      path,
      load: async () => [],
      loadBlocks: async (): Promise<AreaBlocks> => {
        onLoad(path);
        return {
          modules: [],
          pages: [],
          widgets: [
            {
              name: `${path}/${widget}`,
              label: widget,
              module: path,
              designs: [],
              isForStaff: false,
            },
          ],
          widgetSettings: {},
        };
      },
    });
    TestBed.configureTestingModule({
      providers: [
        provideBuildingBlocks({
          areas: [
            area('orders', 'history/latest-order'),
            area('search', 'query/suggestions'),
          ],
          languages: [],
          loadShared: async () => ({
            layouts: [
              { kind: 'arrangement', name: 'columns', label: 'Columns' },
            ],
            interactions: [],
            topics: [],
            fieldTypes: [],
          }),
          loadLayoutOptions: async () => ({
            'arrangement/columns': async () => COLUMNS,
          }),
        }),
      ],
    });
    return TestBed.inject(BuildingBlocks);
  }
});
