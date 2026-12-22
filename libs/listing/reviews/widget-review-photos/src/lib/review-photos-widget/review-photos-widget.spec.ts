import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';
import {
  ReviewsSeed,
  provideReviewsFakes,
} from '@marketplace/listing/reviews/testing';
import { ReviewPhotosOptions } from '../review-photos-options';
import { ReviewPhotosSettings } from '../review-photos-settings/review-photos-settings';
import { ReviewPhotosWidget } from '../review-photos-widget/review-photos-widget';

describe(ReviewPhotosWidget, () => {
  it('opens the picture somebody pressed in full screen', async () => {
    mountReviewPhotos();

    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Show picture 1 in full screen',
      }),
    );

    const dialog = within(await screen.findByRole('dialog'));
    expect(dialog.getAllByAltText(/^Drawing/)[0]).toBeInstanceOf(HTMLElement);
  });

  it('says how many there are where it shows three', async () => {
    mountReviewPhotos({ design: 'compact' });

    expect(
      await screen.findByRole('button', { name: 'All 8 pictures' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountReviewPhotos({ seed: { reviews: [] } });

    const words = await screen.findByText('Nobody has added photos yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountReviewPhotos({ seed: { reviews: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('Nobody has added photos yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountReviewPhotos({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['full', 'compact', 'strip', 'mosaic', 'one-by-one'])(
    'says what matters as “%s”',
    async (design) => {
      mountReviewPhotos({ design });

      expect(
        (await screen.findAllByAltText(/^Drawing/)).length,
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

  function mountReviewPhotos({
    seed = { reviews: reviewMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ReviewsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideReviewsFakes(seed),
        provideRouter([]),
      ],
    });
    const repository = TestBed.inject(ReviewRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ReviewPhotosWidget);
    return repository;
  }

  function mountSettings(options: Partial<ReviewPhotosOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<ReviewPhotosOptions>) => void>();
    TestBed.createComponent(ReviewPhotosSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
