import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideFeeEstimatorFakes } from '@marketplace/seller-success/fee-estimator/testing';
import { CompareSellingPlansPage } from '../compare-selling-plans-page/compare-selling-plans-page';

describe(CompareSellingPlansPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Sales per month': 5, Listings: 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Compare plans' }),
    );

    expect(await screen.findByText('This plan fits you best.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'seller-success/fee-estimator/compare-selling-plans' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Compare plans' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Sales per month': 5, Listings: 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Compare plans' }),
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
        provideFeeEstimatorFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(CompareSellingPlansPage);
    return api;
  }
});
