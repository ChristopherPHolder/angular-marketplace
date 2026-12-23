import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  TillRepositoryFake,
  tillMother,
} from '@marketplace/entities/till/testing';
import {
  TillsSeed,
  provideTillsFakes,
} from '@marketplace/stores/tills/testing';
import { CashDifferenceWidget } from '../cash-difference-widget/cash-difference-widget';

describe(CashDifferenceWidget, () => {
  it('shows no more than the market wants', async () => {
    mountCashDifference({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(tillMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountCashDifference({ label: 'In a tab' });

    await screen.findAllByText(tillMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'Tills' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountCashDifference({
      seed: { tills: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no tills');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCashDifference({ seed: { tills: [] } });

    const words = await screen.findByText('There are no tills');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCashDifference({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountCashDifference();

    expect(
      (await screen.findAllByText(tillMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountCashDifference({
    seed = { tills: tillMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TillsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTillsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(TillRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CashDifferenceWidget);
    return repository;
  }
});
