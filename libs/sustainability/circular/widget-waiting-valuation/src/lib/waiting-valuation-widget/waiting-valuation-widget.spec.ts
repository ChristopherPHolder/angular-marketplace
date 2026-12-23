import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import {
  CircularSeed,
  provideCircularFakes,
} from '@marketplace/sustainability/circular/testing';
import { WaitingValuationWidget } from '../waiting-valuation-widget/waiting-valuation-widget';

describe(WaitingValuationWidget, () => {
  it('shows no more than the market wants', async () => {
    mountWaitingValuation({ options: { count: 2 } });

    await screen.findAllByText(itemMother.list(1)[0].name);
    expect(screen.queryByText(itemMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountWaitingValuation({ label: 'In a tab' });

    await screen.findAllByText(itemMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Waiting for a value' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountWaitingValuation({
      seed: { items: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every item is valued');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountWaitingValuation({ seed: { items: [] } });

    const words = await screen.findByText('Every item is valued');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountWaitingValuation({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountWaitingValuation();

    expect(
      (await screen.findAllByText(itemMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountWaitingValuation({
    seed = { items: itemMother.list(4, { status: 'review' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CircularSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCircularFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(WaitingValuationWidget);
    return repository;
  }
});
