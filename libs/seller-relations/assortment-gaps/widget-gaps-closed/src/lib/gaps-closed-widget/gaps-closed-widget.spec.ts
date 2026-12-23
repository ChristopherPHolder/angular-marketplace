import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  GoalRepositoryFake,
  goalMother,
} from '@marketplace/entities/goal/testing';
import {
  AssortmentGapsSeed,
  provideAssortmentGapsFakes,
} from '@marketplace/seller-relations/assortment-gaps/testing';
import { GapsClosedWidget } from '../gaps-closed-widget/gaps-closed-widget';

describe(GapsClosedWidget, () => {
  it('adds up what counts', async () => {
    mountGapsClosed();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountGapsClosed({ seed: { goals: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No gap is being worked on');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountGapsClosed({ seed: { goals: [] } });

    const words = await screen.findByText('No gap is being worked on');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountGapsClosed({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountGapsClosed({
    seed = { goals: goalMother.list(4, { status: 'reached' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AssortmentGapsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAssortmentGapsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(GoalRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(GapsClosedWidget);
    return repository;
  }
});
