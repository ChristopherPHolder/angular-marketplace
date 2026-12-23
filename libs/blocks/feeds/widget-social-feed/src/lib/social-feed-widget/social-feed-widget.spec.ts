import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  FeedsSeed,
  provideFeedsFakes,
} from '@marketplace/blocks/feeds/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  GuideRepositoryFake,
  guideMother,
} from '@marketplace/entities/guide/testing';
import { SocialFeedWidget } from '../social-feed-widget/social-feed-widget';

describe(SocialFeedWidget, () => {
  it('shows no more than the market wants', async () => {
    mountSocialFeed({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(guideMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountSocialFeed({ label: 'In a tab' });

    await screen.findAllByText(guideMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'From the community' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountSocialFeed({ seed: { guides: [] } });

    const words = await screen.findByText('Nobody has written anything yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSocialFeed({ seed: { guides: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('Nobody has written anything yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSocialFeed({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['grid', 'slider'])('says what matters as “%s”', async (design) => {
    mountSocialFeed({ design });

    expect(
      (await screen.findAllByText(guideMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountSocialFeed({
    seed = {
      guides: guideMother.list(4, { publishedAt: '2026-03-02T10:00:00Z' }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: FeedsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideFeedsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(GuideRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SocialFeedWidget);
    return repository;
  }
});
