import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideRebatesFakes } from '@marketplace/contract-pricing/rebates/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { SetUpARebatePage } from '../set-up-a-rebate-page/set-up-a-rebate-page';

describe(SetUpARebatePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Customer: 'Harbour',
      'Target amount': 1000,
      'Rate in percent': 5,
      From: '2026-04-02',
      To: '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Set it up' }),
    );

    expect(
      await screen.findByText(
        'The program is ready. Sales count from the start date.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'contract-pricing/rebates/set-up-a-rebate' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Set it up' }),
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
      Customer: 'Harbour',
      'Target amount': 1000,
      'Rate in percent': 5,
      From: '2026-04-02',
      To: '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Set it up' }),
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
        provideRebatesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SetUpARebatePage);
    return api;
  }
});
