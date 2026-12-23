import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  PriceChangesSeed,
  providePriceChangesFakes,
} from '@marketplace/contract-pricing/price-changes/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PriceListRepositoryFake,
  priceListMother,
} from '@marketplace/entities/price-list/testing';
import { AffectedAccountsWidget } from '../affected-accounts-widget/affected-accounts-widget';

describe(AffectedAccountsWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountAffectedAccounts({
      seed: { priceLists: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No list is affected');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountAffectedAccounts({ seed: { priceLists: [] } });

    const words = await screen.findByText('No list is affected');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAffectedAccounts({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountAffectedAccounts();

    expect(
      (await screen.findAllByText(priceListMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountAffectedAccounts({
    seed = { priceLists: priceListMother.list(4, { status: 'active' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PriceChangesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePriceChangesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PriceListRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(AffectedAccountsWidget);
    return repository;
  }
});
