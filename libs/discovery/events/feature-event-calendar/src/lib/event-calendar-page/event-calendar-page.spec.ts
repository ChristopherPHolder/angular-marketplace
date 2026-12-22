import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  EventsSeed,
  provideEventsFakes,
} from '@marketplace/discovery/events/testing';
import { guideTitle } from '@marketplace/entities/guide/model';
import {
  GuideRepositoryFake,
  guideMother,
} from '@marketplace/entities/guide/testing';
import { EventCalendarPage } from '../event-calendar-page/event-calendar-page';

/** One that belongs on this page. */
const ONE = guideMother.build({ id: 'demo:3', kind: 'event' });

describe(EventCalendarPage, () => {
  it('shows the newest', async () => {
    openPage({ guides: [ONE] });

    expect(
      (await screen.findAllByText(guideTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ guides: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ guides: [ONE] }, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(guideTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('says what is good to know', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'Add your own' }),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage(seed: EventsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provideEventsFakes(seed), provideRouter([])],
    });
    const fake = TestBed.inject(GuideRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(EventCalendarPage);
    return fake;
  }
});
