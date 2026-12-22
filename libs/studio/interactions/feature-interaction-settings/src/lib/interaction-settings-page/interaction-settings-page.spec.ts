import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { InteractionSettingsPage } from './interaction-settings-page';

describe(InteractionSettingsPage, () => {
  it('saves what happens from now on', async () => {
    openPage();

    await userEvent.selectOptions(
      await screen.findByRole('combobox', { name: 'Opening a listing' }),
      'Side panel',
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the draft' }),
    );

    await expect
      .poll(() => TestBed.inject(StudioBackendFake).saved.interactions)
      .toMatchObject({ 'opening-a-listing': 'side-panel' });
  });

  it('can only be looked at without the permission to change it', async () => {
    openPage(['studio.interactions.view']);

    expect(await screen.findByRole('combobox')).toHaveProperty(
      'disabled',
      true,
    );
  });

  function openPage(permissions?: readonly string[]) {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes({ permissions }), provideRouter([])],
    });
    TestBed.createComponent(InteractionSettingsPage);
  }
});
