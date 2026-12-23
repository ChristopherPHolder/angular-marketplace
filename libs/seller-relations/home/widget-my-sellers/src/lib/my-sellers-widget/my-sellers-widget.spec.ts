import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import {
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/seller-relations/home/testing';
import { MySellersWidget } from '../my-sellers-widget/my-sellers-widget';

describe(MySellersWidget, () => {
  it('shows no more than the market wants', async () => {
    mountMySellers({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(sellerMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountMySellers({ label: 'In a tab' });

    await screen.findAllByText(sellerMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'My sellers' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountMySellers({ seed: { sellers: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No sellers are yours yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMySellers({ seed: { sellers: [] } });

    const words = await screen.findByText('No sellers are yours yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMySellers({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountMySellers();

    expect(
      (await screen.findAllByText(sellerMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountMySellers({
    seed = { sellers: sellerMother.list(4, { status: 'active', sales: 7 }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HomeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHomeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SellerRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MySellersWidget);
    return repository;
  }
});
