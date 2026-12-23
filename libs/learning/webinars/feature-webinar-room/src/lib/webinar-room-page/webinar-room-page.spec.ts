import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { courseTitle } from '@marketplace/entities/course/model';
import {
  CourseRepositoryFake,
  courseMother,
} from '@marketplace/entities/course/testing';
import {
  WebinarsSeed,
  provideWebinarsFakes,
} from '@marketplace/learning/webinars/testing';
import { WebinarRoomPage } from '../webinar-room-page/webinar-room-page';

describe(WebinarRoomPage, () => {
  it('shows the newest', async () => {
    openPage({ courses: [courseMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          courseTitle(courseMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ courses: courseMother.list(3, { status: 'draft' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Being written')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ courses: [] });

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
      (await screen.findAllByText(courseTitle(courseMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Webinars/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/learning/webinars');
  });

  function openPage(seed: WebinarsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provideWebinarsFakes(seed), provideRouter([])],
    });
    const fake = TestBed.inject(CourseRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(WebinarRoomPage);
    return fake;
  }
});
