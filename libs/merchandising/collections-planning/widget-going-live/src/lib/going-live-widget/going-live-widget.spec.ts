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
import { GoingLiveWidget } from '../going-live-widget/going-live-widget';

describe(GoingLiveWidget, () => {
  it('counts down to the next one', async () => {
    mountGoingLive();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountGoingLive({ seed: { seasons: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('Nothing is planned')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountGoingLive({ seed: { seasons: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing is planned');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountGoingLive({ seed: { seasons: [] } });

    const words = await screen.findByText('Nothing is planned');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountGoingLive({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountGoingLive({
    seed = {
      seasons: [
        seasonMother.build({ id: 'demo:1', startsAt: '2030-05-04T10:00:00Z' }),
      ],
    },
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
    TestBed.createComponent(GoingLiveWidget);
    return repository;
  }
});
