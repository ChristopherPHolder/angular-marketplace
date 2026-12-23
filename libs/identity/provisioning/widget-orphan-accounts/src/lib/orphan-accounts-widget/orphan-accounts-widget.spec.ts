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
  ProvisioningSeed,
  provideProvisioningFakes,
} from '@marketplace/identity/provisioning/testing';
import { OrphanAccountsWidget } from '../orphan-accounts-widget/orphan-accounts-widget';

describe(OrphanAccountsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountOrphanAccounts({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(userMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountOrphanAccounts({ label: 'In a tab' });

    await screen.findAllByText(userMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Orphan accounts' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountOrphanAccounts({
      seed: { users: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every account has an owner');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOrphanAccounts({ seed: { users: [] } });

    const words = await screen.findByText('Every account has an owner');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOrphanAccounts({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOrphanAccounts();

    expect(
      (await screen.findAllByText(userMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountOrphanAccounts({
    seed = {
      users: userMother.list(4, {
        status: 'invited',
        joinedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ProvisioningSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideProvisioningFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(UserRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OrphanAccountsWidget);
    return repository;
  }
});
