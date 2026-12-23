import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { lotTitle } from '@marketplace/entities/lot/model';
import {
  LotRepositoryFake,
  lotMother,
} from '@marketplace/entities/lot/testing';
import { LiveSeed, provideLiveFakes } from '@marketplace/saleroom/live/testing';
import { LiveSaleWidget } from '../live-sale-widget/live-sale-widget';

const lot = lotMother.build({ id: 'demo:1', status: 'open' });

describe(LiveSaleWidget, () => {
  it('leads to all about it', async () => {
    mountLiveSale();

    const link = await screen.findByRole('link', { name: 'See the lot' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/undefined/demo:1');
  });

  it('disappears when there is nothing to show', async () => {
    mountLiveSale({ seed: { lots: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No sale is running right now');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLiveSale({ seed: { lots: [] } });

    const words = await screen.findByText('No sale is running right now');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLiveSale({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountLiveSale();

    expect((await screen.findAllByText(lotTitle(lot))).length).toBeGreaterThan(
      0,
    );
  });

  function mountLiveSale({
    seed = { lots: [lot] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: LiveSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideLiveFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(LotRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LiveSaleWidget);
    return repository;
  }
});
