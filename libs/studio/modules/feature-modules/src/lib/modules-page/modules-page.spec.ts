import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { ModulesPage } from './modules-page';

describe(ModulesPage, () => {
  it('saves a market without its bag', async () => {
    openPage();

    await userEvent.click(await screen.findByRole('switch', { name: 'Bag' }));
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the draft' }),
    );

    await expect
      .poll(() => TestBed.inject(StudioBackendFake).saved.modules)
      .toEqual(['listing/reviews', 'listing/details']);
  });

  it('finds a module by what it is for', async () => {
    openPage();

    await userEvent.type(await screen.findByRole('searchbox'), 'about to buy');

    await expect.poll(() => screen.getAllByRole('switch')).toHaveLength(1);
  });

  it('can only be looked at without the permission to change it', async () => {
    openPage(['studio.modules.view']);

    expect(await screen.findByRole('switch', { name: 'Bag' })).toHaveProperty(
      'disabled',
      true,
    );
  });

  function openPage(permissions?: readonly string[]) {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes({ permissions }), provideRouter([])],
    });
    TestBed.createComponent(ModulesPage);
  }
});
