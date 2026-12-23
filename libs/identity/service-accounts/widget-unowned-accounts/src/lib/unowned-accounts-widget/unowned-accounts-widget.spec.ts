import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ApiKeyRepositoryFake,
  apiKeyMother,
} from '@marketplace/entities/api-key/testing';
import {
  ServiceAccountsSeed,
  provideServiceAccountsFakes,
} from '@marketplace/identity/service-accounts/testing';
import { UnownedAccountsWidget } from '../unowned-accounts-widget/unowned-accounts-widget';

describe(UnownedAccountsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountUnownedAccounts({ options: { count: 2 } });

    await screen.findAllByText(apiKeyMother.list(1)[0].name);
    expect(screen.queryByText(apiKeyMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountUnownedAccounts({ label: 'In a tab' });

    await screen.findAllByText(apiKeyMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Unowned accounts' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountUnownedAccounts({
      seed: { apiKeys: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every key has an owner');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUnownedAccounts({ seed: { apiKeys: [] } });

    const words = await screen.findByText('Every key has an owner');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUnownedAccounts({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountUnownedAccounts();

    expect(
      (await screen.findAllByText(apiKeyMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountUnownedAccounts({
    seed = {
      apiKeys: apiKeyMother.list(4, { status: 'active', ownerId: undefined }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ServiceAccountsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideServiceAccountsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ApiKeyRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UnownedAccountsWidget);
    return repository;
  }
});
