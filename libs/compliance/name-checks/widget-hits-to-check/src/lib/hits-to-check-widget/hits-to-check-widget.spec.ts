import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  NameChecksSeed,
  provideNameChecksFakes,
} from '@marketplace/compliance/name-checks/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CaseRepositoryFake,
  caseMother,
} from '@marketplace/entities/case/testing';
import { HitsToCheckWidget } from '../hits-to-check-widget/hits-to-check-widget';

describe(HitsToCheckWidget, () => {
  it('shows no more than the market wants', async () => {
    mountHitsToCheck({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(caseMother.list(4).map((one) => one.subject))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountHitsToCheck({ label: 'In a tab' });

    await screen.findAllByText(caseMother.list(1)[0].subject);
    expect(screen.queryByRole('heading', { name: 'Hits to check' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountHitsToCheck({ seed: { cases: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No hit waits to be checked');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountHitsToCheck({ seed: { cases: [] } });

    const words = await screen.findByText('No hit waits to be checked');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountHitsToCheck({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountHitsToCheck();

    expect(
      (await screen.findAllByText(caseMother.list(1)[0].subject)).length,
    ).toBeGreaterThan(0);
  });

  function mountHitsToCheck({
    seed = {
      cases: caseMother.list(4, {
        status: 'new',
        openedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: NameChecksSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideNameChecksFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(CaseRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(HitsToCheckWidget);
    return repository;
  }
});
