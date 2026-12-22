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
import {
  GuideRepositoryFake,
  guideMother,
} from '@marketplace/entities/guide/testing';
import { RelatedGuidesOptions } from '../related-guides-options';
import { RelatedGuidesSettings } from '../related-guides-settings/related-guides-settings';
import { RelatedGuidesWidget } from '../related-guides-widget/related-guides-widget';

describe(RelatedGuidesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountRelatedGuides({ options: { count: 2 } });

    await screen.findAllByText(guideMother.list(1)[0].title);
    expect(screen.queryByText(guideMother.list(3)[2].title)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountRelatedGuides({ label: 'In a tab' });

    await screen.findAllByText(guideMother.list(1)[0].title);
    expect(screen.queryByRole('heading', { name: 'Worth reading' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountRelatedGuides({ seed: { guides: [] } });

    const words = await screen.findByText('There is nothing else to read yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRelatedGuides({ seed: { guides: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('There is nothing else to read yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRelatedGuides({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['full', 'compact', 'rows', 'carousel', 'table'])(
    'says what matters as “%s”',
    async (design) => {
      mountRelatedGuides({ design });

      expect(
        (await screen.findAllByText(guideMother.list(1)[0].title)).length,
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

  function mountRelatedGuides({
    seed = { guides: guideMother.list(4, { status: 'published', views: 40 }) },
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
    TestBed.createComponent(RelatedGuidesWidget);
    return repository;
  }

  function mountSettings(options: Partial<RelatedGuidesOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<RelatedGuidesOptions>) => void>();
    TestBed.createComponent(RelatedGuidesSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
