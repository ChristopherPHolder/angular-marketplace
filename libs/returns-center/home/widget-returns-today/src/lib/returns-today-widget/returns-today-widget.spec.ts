import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ClaimRepositoryFake,
  claimMother,
} from '@marketplace/entities/claim/testing';
import {
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/returns-center/home/testing';
import { ReturnsTodayWidget } from '../returns-today-widget/returns-today-widget';

describe(ReturnsTodayWidget, () => {
  it('shows no more than the market wants', async () => {
    mountReturnsToday({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(claimMother.list(4).map((one) => one.subject))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountReturnsToday({ label: 'In a tab' });

    await screen.findAllByText(claimMother.list(1)[0].subject);
    expect(
      screen.queryByRole('heading', { name: 'Returns coming in' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountReturnsToday({ seed: { claims: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No returns today');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountReturnsToday({ seed: { claims: [] } });

    const words = await screen.findByText('No returns today');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountReturnsToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountReturnsToday();

    expect(
      (await screen.findAllByText(claimMother.list(1)[0].subject)).length,
    ).toBeGreaterThan(0);
  });

  function mountReturnsToday({
    seed = {
      claims: claimMother.list(4, {
        status: 'open',
        openedAt: '2026-03-02T10:00:00Z',
      }),
    },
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
    const repository = TestBed.inject(ClaimRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ReturnsTodayWidget);
    return repository;
  }
});
