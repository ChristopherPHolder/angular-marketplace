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
  ReturnedGoodsSeed,
  provideReturnedGoodsFakes,
} from '@marketplace/warehouse/returned-goods/testing';
import { ReturnsToCheckWidget } from '../returns-to-check-widget/returns-to-check-widget';

describe(ReturnsToCheckWidget, () => {
  it('shows no more than the market wants', async () => {
    mountReturnsToCheck({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(claimMother.list(4).map((one) => one.subject))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountReturnsToCheck({ label: 'In a tab' });

    await screen.findAllByText(claimMother.list(1)[0].subject);
    expect(
      screen.queryByRole('heading', { name: 'Returns to check' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountReturnsToCheck({
      seed: { claims: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing came back');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountReturnsToCheck({ seed: { claims: [] } });

    const words = await screen.findByText('Nothing came back');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountReturnsToCheck({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountReturnsToCheck();

    expect(
      (await screen.findAllByText(claimMother.list(1)[0].subject)).length,
    ).toBeGreaterThan(0);
  });

  function mountReturnsToCheck({
    seed = {
      claims: claimMother.list(4, {
        status: 'open',
        openedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ReturnedGoodsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideReturnedGoodsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ClaimRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ReturnsToCheckWidget);
    return repository;
  }
});
