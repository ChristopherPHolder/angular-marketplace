import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideDepositsFakes } from '@marketplace/rentals/deposits/testing';
import { ReleaseADepositPage } from '../release-a-deposit-page/release-a-deposit-page';

describe(ReleaseADepositPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Deposit reference': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Release it' }),
    );

    expect(
      await screen.findByText('The money is on its way back.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'rentals/deposits/release-a-deposit' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Release it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Deposit reference': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Release it' }),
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
        provideDepositsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ReleaseADepositPage);
    return api;
  }
});
