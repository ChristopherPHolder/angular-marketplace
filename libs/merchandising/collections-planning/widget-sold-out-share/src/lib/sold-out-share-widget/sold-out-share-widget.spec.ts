import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SeasonRepositoryFake,
  seasonMother,
} from '@marketplace/entities/season/testing';
import {
  CollectionsPlanningSeed,
  provideCollectionsPlanningFakes,
} from '@marketplace/merchandising/collections-planning/testing';
import { SoldOutShareWidget } from '../sold-out-share-widget/sold-out-share-widget';

describe(SoldOutShareWidget, () => {
  it('adds up what counts', async () => {
    mountSoldOutShare();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountSoldOutShare({
      seed: { seasons: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No seasons yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSoldOutShare({ seed: { seasons: [] } });

    const words = await screen.findByText('No seasons yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSoldOutShare({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountSoldOutShare({
    seed = { seasons: seasonMother.list(4, { status: 'on-sale' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CollectionsPlanningSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCollectionsPlanningFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SeasonRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SoldOutShareWidget);
    return repository;
  }
});
