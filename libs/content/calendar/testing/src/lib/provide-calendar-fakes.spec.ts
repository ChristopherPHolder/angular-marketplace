import { TestBed } from '@angular/core/testing';
import { CalendarStore } from '@marketplace/content/calendar/data-access';
import { ArticleRepository } from '@marketplace/entities/article/data-access';
import {
  ArticleRepositoryFake,
  articleMother,
} from '@marketplace/entities/article/testing';
import { provideCalendarFakes } from './provide-calendar-fakes';

describe(provideCalendarFakes, () => {
  it('starts with a few articles', async () => {
    TestBed.configureTestingModule({ providers: [provideCalendarFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CalendarStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCalendarFakes({
          articles: [articleMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ArticleRepositoryFake).getArticles()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideCalendarFakes()] });
    TestBed.inject(ArticleRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ArticleRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
