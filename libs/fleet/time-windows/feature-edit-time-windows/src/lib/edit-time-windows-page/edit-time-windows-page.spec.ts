import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideTimeWindowsFakes } from '@marketplace/fleet/time-windows/testing';
import { EditTimeWindowsPage } from '../edit-time-windows-page/edit-time-windows-page';

describe(EditTimeWindowsPage, () => {
  it('starts with what was kept, and keeps what changed', async () => {
    const api = openPage();
    await screen.findByRole('button', { name: 'Save the times' });
    await fillInForm({
      'First slot starts': '10:30',
      'Last slot ends': '10:30',
      'Hours per slot': 5,
    });
    await fillInForm({ 'Deliveries per slot': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the times' }),
    );

    expect(
      await screen.findByText('Saved. New orders use these times.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { method: 'PUT', path: PATH, body: { hoursPerSlot: 5 } },
    ]);
  });

  it('keeps the answers on the page when it can’t save them', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);
    await screen.findByRole('button', { name: 'Save the times' });
    await fillInForm({
      'First slot starts': '10:30',
      'Last slot ends': '10:30',
      'Hours per slot': 5,
    });
    await fillInForm({ 'Deliveries per slot': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the times' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when it can’t load', async () => {
    const api = openPage((fake) => fake.fail('GET', PATH, 503));
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet(PATH, {});
    await userEvent.click(again);

    expect(
      await screen.findByRole('button', { name: 'Save the times' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH = 'markets/wheels/settings/fleet/time-windows/edit-time-windows';

  function openPage(
    prepare: (api: ApiClientFake) => void = (api) => api.onGet(PATH, {}),
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideTimeWindowsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    prepare(api);
    TestBed.createComponent(EditTimeWindowsPage);
    return api;
  }
});
