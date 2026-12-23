import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { providePermissionsFake } from '@marketplace/core/permissions/testing';
import { StaffPlace } from '../staff-place';
import { StaffMenu } from './staff-menu';

const DOMAINS = [
  'studio.themes',
  'studio.texts',
  'studio.markets',
  'warehouse.picking',
  'platform.usage',
];

describe(StaffMenu, () => {
  it('leads only where somebody may go', async () => {
    await openMenu();

    await userEvent.click(
      screen.getByRole('button', { name: 'Go to another part' }),
    );

    const links = await screen.findAllByRole('menuitem');
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/homes/studio',
      '/homes/warehouse',
    ]);
  });

  it('goes to whatever somebody finds', async () => {
    await openMenu();

    await userEvent.click(screen.getByRole('button', { name: 'Find a page' }));
    await userEvent.type(await screen.findByRole('combobox'), 'pick{Enter}');

    await expect
      .poll(() => TestBed.inject(Router).url)
      .toBe('/homes/warehouse/picking');
  });

  it('knows the groups of an area, and the pages of a domain', async () => {
    await openMenu();
    const place = TestBed.inject(StaffPlace);

    expect(place.sections().map(({ label }) => label)).toEqual([
      'Look',
      'Words and ways',
    ]);
    expect(place.pages()).toEqual([
      { label: 'All texts', path: 'studio/texts' },
      { label: 'Translations', path: 'studio/texts/translations' },
    ]);
  });

  async function openMenu() {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          {
            path: 'homes/studio/texts',
            children: [
              { path: '', title: 'All texts', children: [] },
              { path: 'translations', title: 'Translations', children: [] },
              { path: ':id', title: 'One text', children: [] },
            ],
          },
          { path: '**', children: [] },
        ]),
        provideMarket({
          market: 'homes',
          navigation: DOMAINS.map((name) => ({
            label: name,
            path: name.replace('.', '/'),
            permission: `${name}.view`,
          })),
        }),
        providePermissionsFake(
          'studio.texts.view',
          'studio.themes.view',
          'warehouse.picking.view',
        ),
      ],
    });
    await TestBed.inject(Router).navigateByUrl('/homes/studio/texts');
    TestBed.createComponent(StaffMenu);
    TestBed.tick();
  }
});
