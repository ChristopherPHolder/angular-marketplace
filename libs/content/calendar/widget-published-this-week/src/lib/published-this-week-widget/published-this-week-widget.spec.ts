import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  CalendarSeed,
  provideCalendarFakes,
} from '@marketplace/content/calendar/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ArticleRepositoryFake,
  articleMother,
} from '@marketplace/entities/article/testing';
import { PublishedThisWeekWidget } from '../published-this-week-widget/published-this-week-widget';

describe(PublishedThisWeekWidget, () => {
  it('shows no more than the market wants', async () => {
    mountPublishedThisWeek({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(articleMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountPublishedThisWeek({ label: 'In a tab' });

    await screen.findAllByText(articleMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Just published' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountPublishedThisWeek({
      seed: { articles: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing went out lately');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPublishedThisWeek({ seed: { articles: [] } });

    const words = await screen.findByText('Nothing went out lately');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPublishedThisWeek({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPublishedThisWeek();

    expect(
      (await screen.findAllByText(articleMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountPublishedThisWeek({
    seed = {
      articles: articleMother.list(4, {
        status: 'published',
        publishedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CalendarSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCalendarFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ArticleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PublishedThisWeekWidget);
    return repository;
  }
});
