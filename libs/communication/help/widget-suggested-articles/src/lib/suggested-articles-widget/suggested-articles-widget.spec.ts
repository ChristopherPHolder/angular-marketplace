import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  HelpSeed,
  provideHelpFakes,
} from '@marketplace/communication/help/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  GuideRepositoryFake,
  guideMother,
} from '@marketplace/entities/guide/testing';
import { SuggestedArticlesWidget } from '../suggested-articles-widget/suggested-articles-widget';

describe(SuggestedArticlesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountSuggestedArticles({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(guideMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountSuggestedArticles({ label: 'In a tab' });

    await screen.findAllByText(guideMother.list(1)[0].title);
    expect(screen.queryByRole('heading', { name: 'Read by many' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountSuggestedArticles({ seed: { guides: [] } });

    const words = await screen.findByText('There are no articles yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSuggestedArticles({
      seed: { guides: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('There are no articles yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSuggestedArticles({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountSuggestedArticles();

    expect(
      (await screen.findAllByText(guideMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountSuggestedArticles({
    seed = { guides: guideMother.list(4, { views: 7 }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HelpSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHelpFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(GuideRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SuggestedArticlesWidget);
    return repository;
  }
});
