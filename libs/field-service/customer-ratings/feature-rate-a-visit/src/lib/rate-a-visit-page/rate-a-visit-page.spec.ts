import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCustomerRatingsFakes } from '@marketplace/field-service/customer-ratings/testing';
import { RateAVisitPage } from '../rate-a-visit-page/rate-a-visit-page';

describe(RateAVisitPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Visit you mean': 'Harbour', Stars: 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send your rating' }),
    );

    expect(await screen.findByText('Thank you for telling us.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'field-service/customer-ratings/rate-a-visit' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send your rating' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Visit you mean': 'Harbour', Stars: 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send your rating' }),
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
        provideCustomerRatingsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RateAVisitPage);
    return api;
  }
});
