import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  PlacesSeed,
  providePlacesFakes,
} from '@marketplace/blocks/places/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  StoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';
import { BranchCardWidget } from '../branch-card-widget/branch-card-widget';

describe(BranchCardWidget, () => {
  it('shows the store a market chose', async () => {
    const [first, second] = storeMother.list(2, { status: 'open' });
    mountBranchCard({
      options: { store: second.id },
      seed: { stores: [first, second] },
    });

    expect(
      await screen.findByRole('heading', { name: second.name }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('heading', { name: first.name })).toBeNull();
  });

  it('can be called', async () => {
    mountBranchCard();

    expect(
      await screen.findByRole('link', { name: '+00 555 0151' }),
    ).toHaveProperty('href', 'tel:+005550151');
  });

  it('disappears when there is nothing to show', async () => {
    mountBranchCard({ seed: { stores: [] } });

    const words = await screen.findByText('This store isn’t here anymore');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBranchCard({ seed: { stores: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('This store isn’t here anymore');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBranchCard({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountBranchCard();

    expect(
      (await screen.findAllByText(storeMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountBranchCard({
    seed = { stores: storeMother.list(1, { status: 'open' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PlacesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePlacesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(StoreRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BranchCardWidget);
    return repository;
  }
});
