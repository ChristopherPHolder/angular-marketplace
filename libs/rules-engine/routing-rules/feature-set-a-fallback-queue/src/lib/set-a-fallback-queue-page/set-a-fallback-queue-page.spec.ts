import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideRoutingRulesFakes } from '@marketplace/rules-engine/routing-rules/testing';
import { SetAFallbackQueuePage } from '../set-a-fallback-queue-page/set-a-fallback-queue-page';

describe(SetAFallbackQueuePage, () => {
  it('starts with what was kept, and keeps what changed', async () => {
    const api = openPage();
    await screen.findByRole('button', { name: 'Save the queue' });
    await fillInForm({
      'Team for unmatched cases': 'Harbour',
      'Alert after hours waiting': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the queue' }),
    );

    expect(
      await screen.findByText('Cases no rule matches go there now.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { method: 'PUT', path: PATH, body: { teamUnmatchedCases: 'Harbour' } },
    ]);
  });

  it('keeps the answers on the page when it can’t save them', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);
    await screen.findByRole('button', { name: 'Save the queue' });
    await fillInForm({
      'Team for unmatched cases': 'Harbour',
      'Alert after hours waiting': 5,
    });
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
    'markets/wheels/settings/rules-engine/routing-rules/set-a-fallback-queue';

  function openPage(
    prepare: (api: ApiClientFake) => void = (api) => api.onGet(PATH, {}),
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideRoutingRulesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    prepare(api);
    TestBed.createComponent(SetAFallbackQueuePage);
    return api;
  }
});
