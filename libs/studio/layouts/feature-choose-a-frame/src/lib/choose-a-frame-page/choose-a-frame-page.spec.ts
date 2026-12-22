import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideLayoutsFakes } from '@marketplace/studio/layouts/testing';
import { StudioBackendFake } from '@marketplace/studio/markets/testing';
import { ChooseAFramePage } from './choose-a-frame-page';

describe(ChooseAFramePage, () => {
  it('saves another frame, without the options of the last one', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Bottom tabs' }),
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the draft' }),
    );

    await expect
      .poll(() => TestBed.inject(StudioBackendFake).saved)
      .toMatchObject({ frame: 'bottom-tabs' });
  });

  it('goes back to the frame that was there', async () => {
    openPage();
    await userEvent.click(
      await screen.findByRole('radio', { name: 'Bottom tabs' }),
    );

    await userEvent.click(screen.getByRole('button', { name: 'Undo' }));

    await expect
      .poll(() => screen.getByRole('radio', { name: 'Header and footer' }))
      .toHaveProperty('checked', true);
  });

  it('can only be looked at without the permission to change it', async () => {
    openPage(['studio.layouts.view']);

    const frame = await screen.findByRole('radio', { name: 'Bottom tabs' });
    expect(frame.closest('fieldset')).toHaveProperty('disabled', true);
    expect(screen.queryByRole('button', { name: 'Save the draft' })).toBeNull();
  });

  function openPage(permissions?: readonly string[]) {
    TestBed.configureTestingModule({
      providers: [provideLayoutsFakes({ permissions }), provideRouter([])],
    });
    TestBed.createComponent(ChooseAFramePage);
  }
});
