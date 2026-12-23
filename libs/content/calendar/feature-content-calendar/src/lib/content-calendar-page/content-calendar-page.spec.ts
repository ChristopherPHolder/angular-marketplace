import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  CalendarSeed,
  provideCalendarFakes,
} from '@marketplace/content/calendar/testing';
import { articleTitle } from '@marketplace/entities/article/model';
import {
  ArticleRepositoryFake,
  articleMother,
} from '@marketplace/entities/article/testing';
import { ContentCalendarPage } from '../content-calendar-page/content-calendar-page';

describe(ContentCalendarPage, () => {
  it('shows the newest', async () => {
    openPage({ articles: [articleMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          articleTitle(articleMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ articles: articleMother.list(3, { status: 'draft' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Draft')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ articles: [] });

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
      (await screen.findAllByText(articleTitle(articleMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('says what is good to know', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'A good rhythm' }),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage(seed: CalendarSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provideCalendarFakes(seed), provideRouter([])],
    });
    const fake = TestBed.inject(ArticleRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ContentCalendarPage);
    return fake;
  }
});
