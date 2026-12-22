import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  GuidesSeed,
  provideGuidesFakes,
} from '@marketplace/discovery/guides/testing';
import { guideTitle } from '@marketplace/entities/guide/model';
import {
  GuideRepositoryFake,
  guideMother,
} from '@marketplace/entities/guide/testing';
import { GuideTeaserWidget } from '../guide-teaser-widget/guide-teaser-widget';

const guide = guideMother.build({ id: 'demo:1', status: 'published' });

describe(GuideTeaserWidget, () => {
  it('leads to all about it', async () => {
    mountGuideTeaser();

    const link = await screen.findByRole('link', { name: 'Read it' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/discovery/guides/guide/demo:1');
  });

  it('disappears when there is nothing to show', async () => {
    mountGuideTeaser({ seed: { guides: [] } });

    const words = await screen.findByText('There are no guides yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountGuideTeaser({ seed: { guides: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('There are no guides yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountGuideTeaser({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountGuideTeaser();

    expect(
      (await screen.findAllByText(guideTitle(guide))).length,
    ).toBeGreaterThan(0);
  });

  function mountGuideTeaser({
    seed = { guides: [guide] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: GuidesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideGuidesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(GuideRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(GuideTeaserWidget);
    return repository;
  }
});
