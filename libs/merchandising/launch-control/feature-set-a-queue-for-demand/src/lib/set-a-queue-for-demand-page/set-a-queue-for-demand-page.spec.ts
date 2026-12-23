import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideLaunchControlFakes } from '@marketplace/merchandising/launch-control/testing';
import { SetAQueueForDemandPage } from '../set-a-queue-for-demand-page/set-a-queue-for-demand-page';

describe(SetAQueueForDemandPage, () => {
  it('starts with what was kept, and keeps what changed', async () => {
    const api = openPage();
    await screen.findByRole('button', { name: 'Save the queue' });
    await fillInForm({ 'Shoppers let in each minute': 10 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the queue' }),
    );

    expect(await screen.findByText('The queue is set.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { method: 'PUT', path: PATH, body: { shoppersLetEach: 10 } },
    ]);
  });

  it('keeps the answers on the page when it can’t save them', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);
    await screen.findByRole('button', { name: 'Save the queue' });
    await fillInForm({ 'Shoppers let in each minute': 10 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the queue' }),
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
      await screen.findByRole('button', { name: 'Save the queue' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH =
    'markets/wheels/settings/merchandising/launch-control/set-a-queue-for-demand';

  function openPage(
    prepare: (api: ApiClientFake) => void = (api) => api.onGet(PATH, {}),
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideLaunchControlFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    prepare(api);
    TestBed.createComponent(SetAQueueForDemandPage);
    return api;
  }
});
