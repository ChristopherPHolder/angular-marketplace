import { routes } from './routes';

describe('routes of operations/personalisation', () => {
  it('has a page behind every address', async () => {
    const pages = await Promise.all(
      (routes[0].children ?? []).map(async (route) => [
        route.path,
        await route.loadComponent?.(),
      ]),
    );

    expect(pages.map(([path]) => path)).toEqual([
      '',
      'group/:id',
      'person-settings/:id',
    ]);
    expect(pages.every(([, component]) => component)).toBe(true);
  });
});
