import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideScorecardsFakes } from '@marketplace/sourcing/scorecards/testing';
import { RateASupplierPage } from '../rate-a-supplier-page/rate-a-supplier-page';

describe(RateASupplierPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Supplier: 'Harbour',
      'On time': 5,
      Quality: 5,
      Communication: 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the rating' }),
    );

    expect(
      await screen.findByText('Saved. It counts in the next scorecard.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'sourcing/scorecards/rate-a-supplier' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the rating' }),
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
      Supplier: 'Harbour',
      'On time': 5,
      Quality: 5,
      Communication: 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the rating' }),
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
        provideScorecardsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RateASupplierPage);
    return api;
  }
});
