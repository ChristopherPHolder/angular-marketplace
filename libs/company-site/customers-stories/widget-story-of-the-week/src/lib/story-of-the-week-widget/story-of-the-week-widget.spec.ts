import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  CustomersStoriesSeed,
  provideCustomersStoriesFakes,
} from '@marketplace/company-site/customers-stories/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { articleTitle } from '@marketplace/entities/article/model';
import {
  ArticleRepositoryFake,
  articleMother,
} from '@marketplace/entities/article/testing';
import { StoryOfTheWeekWidget } from '../story-of-the-week-widget/story-of-the-week-widget';

const article = articleMother.build({ id: 'demo:1', status: 'published' });

describe(StoryOfTheWeekWidget, () => {
  it('leads to all about it', async () => {
    mountStoryOfTheWeek();

    const link = await screen.findByRole('link', { name: 'Read the story' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/company-site/customers-stories');
  });

  it('disappears when there is nothing to show', async () => {
    mountStoryOfTheWeek({ seed: { articles: [] } });

    const words = await screen.findByText('No story yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountStoryOfTheWeek({
      seed: { articles: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('No story yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountStoryOfTheWeek({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountStoryOfTheWeek();

    expect(
      (await screen.findAllByText(articleTitle(article))).length,
    ).toBeGreaterThan(0);
  });

  function mountStoryOfTheWeek({
    seed = { articles: [article] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CustomersStoriesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCustomersStoriesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ArticleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(StoryOfTheWeekWidget);
    return repository;
  }
});
