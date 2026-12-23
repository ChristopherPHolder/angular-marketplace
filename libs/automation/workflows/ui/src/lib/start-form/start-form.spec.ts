import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { StartForm } from './start-form';

describe(StartForm, () => {
  it('starts with a name and a team', async () => {
    const started = await mountForm();

    await userEvent.type(
      screen.getByRole('textbox', { name: /What it is called/ }),
      ' Close the week ',
    );
    await userEvent.click(screen.getByRole('button', { name: 'Go on' }));

    await expect
      .poll(() => started.mock.lastCall)
      .toEqual([{ name: 'Close the week', team: 'orders' }]);
  });

  it('doesn’t start without a name', async () => {
    const started = await mountForm();

    await userEvent.click(screen.getByRole('button', { name: 'Go on' }));

    expect(await screen.findByRole('alert')).toBeTruthy();
    expect(started).not.toHaveBeenCalled();
  });
});

async function mountForm() {
  TestBed.configureTestingModule({
    providers: [provideMarket({ market: 'harbour', name: 'Harbour' })],
  });
  const started = vi.fn();
  TestBed.createComponent(StartForm, {
    bindings: [outputBinding('started', started)],
  });
  await screen.findByRole('button', { name: 'Go on' });
  return started;
}
