import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CampaignRepositoryFake,
  campaignMother,
} from '@marketplace/entities/campaign/testing';
import {
  JourneysOnsiteSeed,
  provideJourneysOnsiteFakes,
} from '@marketplace/personalization/journeys-onsite/testing';
import { PeopleInsideWidget } from '../people-inside-widget/people-inside-widget';

describe(PeopleInsideWidget, () => {
  it('shows no more than the market wants', async () => {
    mountPeopleInside({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(campaignMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountPeopleInside({ label: 'In a tab' });

    await screen.findAllByText(campaignMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Journeys running' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountPeopleInside({
      seed: { campaigns: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No journey is running');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPeopleInside({ seed: { campaigns: [] } });

    const words = await screen.findByText('No journey is running');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPeopleInside({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPeopleInside();

    expect(
      (await screen.findAllByText(campaignMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountPeopleInside({
    seed = {
      campaigns: campaignMother.list(4, {
        status: 'running',
        startsAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: JourneysOnsiteSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideJourneysOnsiteFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CampaignRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PeopleInsideWidget);
    return repository;
  }
});
