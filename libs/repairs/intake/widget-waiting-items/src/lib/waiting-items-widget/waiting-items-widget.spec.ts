import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RepairRepositoryFake,
  repairMother,
} from '@marketplace/entities/repair/testing';
import {
  IntakeSeed,
  provideIntakeFakes,
} from '@marketplace/repairs/intake/testing';
import { WaitingItemsWidget } from '../waiting-items-widget/waiting-items-widget';

describe(WaitingItemsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountWaitingItems({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(repairMother.list(4).map((one) => one.fault))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountWaitingItems({ label: 'In a tab' });

    await screen.findAllByText(repairMother.list(1)[0].fault);
    expect(
      screen.queryByRole('heading', { name: 'Waiting to be looked at' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountWaitingItems({
      seed: { repairs: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing waits to be looked at');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountWaitingItems({ seed: { repairs: [] } });

    const words = await screen.findByText('Nothing waits to be looked at');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountWaitingItems({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountWaitingItems();

    expect(
      (await screen.findAllByText(repairMother.list(1)[0].fault)).length,
    ).toBeGreaterThan(0);
  });

  function mountWaitingItems({
    seed = {
      repairs: repairMother.list(4, {
        status: 'received',
        receivedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: IntakeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideIntakeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(RepairRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(WaitingItemsWidget);
    return repository;
  }
});
