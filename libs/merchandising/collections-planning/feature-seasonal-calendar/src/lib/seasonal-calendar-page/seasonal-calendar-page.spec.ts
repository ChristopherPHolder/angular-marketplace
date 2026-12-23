import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { seasonTitle } from '@marketplace/entities/season/model';
import {
  SeasonRepositoryFake,
  seasonMother,
} from '@marketplace/entities/season/testing';
import {
  CollectionsPlanningSeed,
  provideCollectionsPlanningFakes,
} from '@marketplace/merchandising/collections-planning/testing';
import { SeasonalCalendarPage } from '../seasonal-calendar-page/seasonal-calendar-page';

describe(SeasonalCalendarPage, () => {
  it('shows the newest', async () => {
    openPage({ seasons: [seasonMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          seasonTitle(seasonMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ seasons: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(seasonTitle(seasonMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Planned collections/ })
      ).getAttribute('href'),
    ).toBe('/wheels/merchandising/collections-planning');
  });

  function openPage(seed: CollectionsPlanningSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideCollectionsPlanningFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(SeasonRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(SeasonalCalendarPage);
    return fake;
  }
});
