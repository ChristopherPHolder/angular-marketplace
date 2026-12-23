import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideLoansFakes } from '@marketplace/treasury/loans/testing';
import { DrawOnAFacilityPage } from '../draw-on-a-facility-page/draw-on-a-facility-page';

describe(DrawOnAFacilityPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Facility name': 'Harbour',
      'Amount to draw': 5,
      'Needed on': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Request the drawing' }),
    );

    expect(
      await screen.findByText('The request is sent to the bank.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'treasury/loans/draw-on-a-facility' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Request the drawing' }),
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
      'Facility name': 'Harbour',
      'Amount to draw': 5,
      'Needed on': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Request the drawing' }),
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
        provideLoansFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(DrawOnAFacilityPage);
    return api;
  }
});
