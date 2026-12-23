import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApiClientFake } from '@marketplace/core/api/testing';
import {
  ClaimRepositoryFake,
  claimMother,
} from '@marketplace/entities/claim/testing';
import { orderMother } from '@marketplace/entities/order/testing';
import { provideDisputesFakes } from '@marketplace/operations/disputes/testing';
import { DisputePage } from './dispute-page';

const CLAIM = claimMother.build({
  id: 'demo:1',
  subject: 'It never came',
  orderId: 'demo:7',
  status: 'waiting-for-seller',
  reason: 'not-arrived',
  amount: { amount: 80, currency: 'EUR' },
  decision: undefined,
});

describe(DisputePage, () => {
  it('suggests what the facts say, and lets people think otherwise', async () => {
    const { api } = await mountPage();

    // It was never sent, so the money should go back.
    await expect(
      screen.findByRole('radio', { name: /All of it goes back/ }),
    ).resolves.toMatchObject({ checked: true });

    await userEvent.click(screen.getByRole('radio', { name: /share it/ }));
    expect(screen.getAllByText('€40')).toHaveLength(2);
    await userEvent.click(screen.getByRole('button', { name: 'Decide' }));

    await expect
      .poll(() => api.writes.at(0)?.body)
      .toMatchObject({ outcome: 'split', share: 50 });
    await expect(
      screen.findByRole('heading', { name: 'Decision' }),
    ).resolves.toBeInstanceOf(HTMLElement);
  });

  it('asks one side first', async () => {
    const { claims } = await mountPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask the buyer' }),
    );
    await userEvent.click(screen.getByRole('radio', { name: 'For pictures' }));
    await userEvent.click(
      screen.getByRole('button', { name: 'Ask the buyer' }),
    );

    await expect
      .poll(() => claims.getClaims()[0].status)
      .toBe('waiting-for-buyer');
    await expect(
      screen.findAllByText(/Please add pictures/),
    ).resolves.not.toHaveLength(0);
  });

  it('decides nothing for people who only look', async () => {
    await mountPage(['operations.disputes.view']);

    await screen.findByRole('heading', { name: 'What we know' });
    expect(screen.queryByRole('radio')).toBeNull();
    expect(screen.queryByRole('button', { name: /Ask/ })).toBeNull();
  });

  async function mountPage(permissions?: readonly string[]) {
    TestBed.configureTestingModule({
      providers: [
        provideDisputesFakes({
          claims: [CLAIM],
          orders: [orderMother.build({ id: 'demo:7' })],
          permissions,
        }),
        provideRouter([
          { path: 'dispute/:id', component: DisputePage },
          { path: '**', children: [] },
        ]),
      ],
    });
    await RouterTestingHarness.create('/dispute/demo:1');
    return {
      api: TestBed.inject(ApiClientFake),
      claims: TestBed.inject(ClaimRepositoryFake),
    };
  }
});
