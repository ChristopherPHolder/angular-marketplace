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
  NewProductsSeed,
  provideNewProductsFakes,
} from '@marketplace/planning/new-products/testing';
import { LaunchesAheadWidget } from '../launches-ahead-widget/launches-ahead-widget';

describe(LaunchesAheadWidget, () => {
  it('shows no more than the market wants', async () => {
    mountLaunchesAhead({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(itemMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountLaunchesAhead({ label: 'In a tab' });

    await screen.findAllByText(itemMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Launches ahead' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountLaunchesAhead({ seed: { items: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing is about to launch');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLaunchesAhead({ seed: { items: [] } });

    const words = await screen.findByText('Nothing is about to launch');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLaunchesAhead({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountLaunchesAhead();

    expect(
      (await screen.findAllByText(itemMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountLaunchesAhead({
    seed = {
      items: itemMother.list(4, {
        status: 'draft',
        updatedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: NewProductsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideNewProductsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LaunchesAheadWidget);
    return repository;
  }
});
