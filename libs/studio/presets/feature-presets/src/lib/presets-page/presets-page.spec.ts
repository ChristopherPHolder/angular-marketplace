import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { PresetsPage } from './presets-page';

describe(PresetsPage, () => {
  it('saves a new look without its frame', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('radio', { name: /^App like/ }),
    );
    await userEvent.click(
      screen.getByRole('checkbox', { name: 'The frame around every page' }),
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the draft' }),
    );

    const backend = TestBed.inject(StudioBackendFake);
    await expect.poll(() => backend.saved.pages).toBeDefined();
    expect(backend.saved.interactions).toBeDefined();
    expect(backend.saved.frame).toBeUndefined();
  });

  it('can only be looked at without the permission to change it', async () => {
    openPage(['studio.presets.view']);

    await screen.findByRole('radio');

    expect(
      screen.getByRole('group', { name: 'Look' }).hasAttribute('disabled'),
    ).toBe(true);
  });

  function openPage(permissions?: readonly string[]) {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes({ permissions }), provideRouter([])],
    });
    TestBed.createComponent(PresetsPage);
  }
});
