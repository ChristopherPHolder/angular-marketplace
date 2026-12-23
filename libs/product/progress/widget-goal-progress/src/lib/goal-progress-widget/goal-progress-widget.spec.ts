import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  ProgressSeed,
  provideProgressFakes,
} from '@marketplace/product/progress/testing';
import { GoalProgressWidget } from '../goal-progress-widget/goal-progress-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: { joined: 34 },
});

describe(GoalProgressWidget, () => {
  it('says how much is left', async () => {
    mountGoalProgress({ options: { target: 39 } });
    const bar = await screen.findByRole('progressbar');

    expect(bar.getAttribute('aria-valuemax')).toBe('39');
    expect(screen.getByText(/to go/).textContent).toMatch(/\b5\b/);
  });

  it('disappears when there is nothing to show', async () => {
    mountGoalProgress({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText('This one is not a group order');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountGoalProgress({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('This one is not a group order');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountGoalProgress({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountGoalProgress({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountGoalProgress();

    expect((await screen.findAllByText(/34/)).length).toBeGreaterThan(0);
  });

  function mountGoalProgress({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ProgressSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideProgressFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(GoalProgressWidget);
    return repository;
  }
});
