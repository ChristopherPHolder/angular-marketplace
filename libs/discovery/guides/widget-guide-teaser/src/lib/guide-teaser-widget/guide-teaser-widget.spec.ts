import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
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
import { GuideTeaserOptions } from '../guide-teaser-options';
import { GuideTeaserSettings } from '../guide-teaser-settings/guide-teaser-settings';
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

  it.each(['full', 'compact', 'card', 'banner', 'one-line'])(
    'says what matters as “%s”',
    async (design) => {
      mountGuideTeaser({ design });

      expect(
        (await screen.findAllByText(guideTitle(guide))).length,
      ).toBeGreaterThan(0);
    },
  );

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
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

  function mountSettings(options: Partial<GuideTeaserOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<GuideTeaserOptions>) => void>();
    TestBed.createComponent(GuideTeaserSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
