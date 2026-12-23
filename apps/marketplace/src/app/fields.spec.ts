import { fields } from '@marketplace/fields/registration';

describe('fields', () => {
  it('have a component behind every surface', async () => {
    const loads = fields.flatMap(({ type, load }) =>
      Object.entries(load).map(async ([surface, from]) => ({
        field: `${type} ${surface}`,
        component: await from(),
      })),
    );

    const missing = (await Promise.all(loads)).filter(
      ({ component }) => !component,
    );

    expect(missing).toEqual([]);
  });
});
