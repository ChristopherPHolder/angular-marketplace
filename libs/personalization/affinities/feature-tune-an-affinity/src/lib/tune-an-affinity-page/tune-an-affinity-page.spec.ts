import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideAffinitiesFakes } from '@marketplace/personalization/affinities/testing';
import { TuneAnAffinityPage } from '../tune-an-affinity-page/tune-an-affinity-page';

describe(TuneAnAffinityPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Category: 'Harbour',
      'Related category': 'Harbour',
      Strength: 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Tune it' }),
    );

    expect(
      await screen.findByText('The new strength applies from tonight.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'personalization/affinities/tune-an-affinity' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Tune it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      Category: 'Harbour',
      'Related category': 'Harbour',
      Strength: 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Tune it' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideAffinitiesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(TuneAnAffinityPage);
    return api;
  }
});
