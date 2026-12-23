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
import { StageTrackerWidget } from '../stage-tracker-widget/stage-tracker-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    stages: [
      'Ordered | yes',
      'Being made | yes',
      'Quality check | no',
      'Ready | no',
    ],
  },
});

describe(StageTrackerWidget, () => {
  it('counts what is there', async () => {
    mountStageTracker();

    expect(await screen.findByText('2 of 4')).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountStageTracker({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText('It is ready now');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountStageTracker({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('It is ready now');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountStageTracker({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountStageTracker({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountStageTracker();

    expect(
      (await screen.findAllByText('Quality check')).length,
    ).toBeGreaterThan(0);
  });

  function mountStageTracker({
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
    TestBed.createComponent(StageTrackerWidget);
    return repository;
  }
});
