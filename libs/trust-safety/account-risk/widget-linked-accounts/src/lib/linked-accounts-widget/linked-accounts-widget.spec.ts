import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  UserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import {
  AccountRiskSeed,
  provideAccountRiskFakes,
} from '@marketplace/trust-safety/account-risk/testing';
import { LinkedAccountsWidget } from '../linked-accounts-widget/linked-accounts-widget';

describe(LinkedAccountsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountLinkedAccounts({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(userMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountLinkedAccounts({ label: 'In a tab' });

    await screen.findAllByText(userMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Linked accounts' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountLinkedAccounts({
      seed: { users: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No linked accounts found');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLinkedAccounts({ seed: { users: [] } });

    const words = await screen.findByText('No linked accounts found');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLinkedAccounts({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountLinkedAccounts();

    expect(
      (await screen.findAllByText(userMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountLinkedAccounts({
    seed = {
      users: userMother.list(4, {
        status: 'active',
        verified: false,
        joinedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AccountRiskSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAccountRiskFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(UserRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LinkedAccountsWidget);
    return repository;
  }
});
