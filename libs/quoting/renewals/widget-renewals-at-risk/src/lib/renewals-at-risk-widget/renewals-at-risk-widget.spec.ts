import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ContractRepositoryFake,
  contractMother,
} from '@marketplace/entities/contract/testing';
import {
  RenewalsSeed,
  provideRenewalsFakes,
} from '@marketplace/quoting/renewals/testing';
import { RenewalsAtRiskWidget } from '../renewals-at-risk-widget/renewals-at-risk-widget';

describe(RenewalsAtRiskWidget, () => {
  it('shows no more than the market wants', async () => {
    mountRenewalsAtRisk({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(contractMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountRenewalsAtRisk({ label: 'In a tab' });

    await screen.findAllByText(contractMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Renewals at risk' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountRenewalsAtRisk({
      seed: { contracts: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No contract is at risk');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRenewalsAtRisk({ seed: { contracts: [] } });

    const words = await screen.findByText('No contract is at risk');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRenewalsAtRisk({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountRenewalsAtRisk();

    expect(
      (await screen.findAllByText(contractMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountRenewalsAtRisk({
    seed = {
      contracts: contractMother.list(4, {
        status: 'signed',
        endsAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RenewalsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRenewalsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ContractRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RenewalsAtRiskWidget);
    return repository;
  }
});
