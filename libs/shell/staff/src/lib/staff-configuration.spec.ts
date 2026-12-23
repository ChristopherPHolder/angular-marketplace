import { marketMother } from '@marketplace/core/configuration/testing';
import { staffConfiguration } from './staff-configuration';

const homes = marketMother.homes();

describe(staffConfiguration, () => {
  it('looks the same for the staff of every market', () => {
    const configuration = staffConfiguration(homes, []);

    expect(configuration).toMatchObject({
      market: homes.market,
      name: homes.name,
      currency: homes.currency,
      language: 'en',
      texts: {},
      frame: 'dashboard',
    });
    expect(configuration.theme).not.toEqual(homes.theme);
  });

  it('has everything in its menu that the areas for staff have', () => {
    const { navigation } = staffConfiguration(homes, [
      { path: 'studio', domains: ['web-addresses'] },
      { path: 'orders', domains: ['history'] },
    ]);

    expect(navigation).toEqual([
      {
        label: 'Web addresses',
        path: 'studio/web-addresses',
        permission: 'studio.web-addresses.view',
      },
    ]);
  });
});
