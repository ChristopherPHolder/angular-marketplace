import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ListingsSeed,
  provideListingsFakes,
} from '@marketplace/blocks/listings/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { ListingCarouselOptions } from '../listing-carousel-options';
import { ListingCarouselSettings } from '../listing-carousel-settings/listing-carousel-settings';
import { ListingCarouselWidget } from '../listing-carousel-widget/listing-carousel-widget';

describe(ListingCarouselWidget, () => {
  it('leads to each of them', async () => {
    mountListingCarousel();

    expect(
      (
        await screen.findAllByRole('link', {
          name: new RegExp(listingMother.list(1)[0].title),
        })
      )[0],
    ).toHaveProperty('pathname', '/wheels/listing/details/demo:1');
  });

  it('brings the next one to the front', async () => {
    mountListingCarousel({ design: 'coverflow' });
    const [first, second] = listingMother.list(2);
    const isInFront = (name: string) =>
      !screen.getByText(name).closest('[inert]');
    await screen.findByText(first.title);

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    await expect.poll(() => isInFront(second.title)).toBe(true);
    expect(isInFront(first.title)).toBe(false);
  });

  it('disappears when there is nothing to show', async () => {
    mountListingCarousel({ seed: { listings: [] } });

    const words = await screen.findByText('Nothing for sale right now');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountListingCarousel({
      seed: { listings: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('Nothing for sale right now');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountListingCarousel({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['peek', 'coverflow', 'full-bleed'])(
    'says what matters as “%s”',
    async (design) => {
      mountListingCarousel({ design });

      expect(
        (await screen.findAllByText(listingMother.list(1)[0].title)).length,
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

  function mountListingCarousel({
    seed = {
      listings: listingMother.list(5, {
        status: 'live',
        favorites: 9,
        publishedAt: '2026-03-01T09:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ListingsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideListingsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ListingCarouselWidget);
    return repository;
  }

  function mountSettings(options: Partial<ListingCarouselOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<ListingCarouselOptions>) => void>();
    TestBed.createComponent(ListingCarouselSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
