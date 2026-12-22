import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ShowcasesSeed,
  provideShowcasesFakes,
} from '@marketplace/blocks/showcases/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { LookbookOptions } from '../lookbook-options';
import { LookbookSettings } from '../lookbook-settings/lookbook-settings';
import { LookbookWidget } from '../lookbook-widget/lookbook-widget';

describe(LookbookWidget, () => {
  it('says what stands where on the picture of a market', async () => {
    mountLookbook({
      options: {
        picture: '/room.webp',
        shows: 'A room',
        spots: [{ listing: 'demo:2', left: 30, top: 60 }],
      },
    });
    const [, second] = listingMother.list(2);

    await userEvent.click(
      await screen.findByRole('button', { name: second.title }),
    );

    expect(
      await screen.findByRole('link', { name: new RegExp(second.title) }),
    ).toHaveProperty('pathname', '/wheels/listing/details/demo:2');
    expect(screen.getByRole('img', { name: 'A room' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountLookbook({ seed: { listings: [] } });

    const words = await screen.findByText('Nothing for sale right now');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLookbook({ seed: { listings: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('Nothing for sale right now');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLookbook({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['hotspots', 'collage'])(
    'says what matters as “%s”',
    async (design) => {
      mountLookbook({ design });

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

  function mountLookbook({
    seed = {
      listings: listingMother.list(5, {
        status: 'live',
        publishedAt: '2026-03-01T09:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ShowcasesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideShowcasesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LookbookWidget);
    return repository;
  }

  function mountSettings(options: Partial<LookbookOptions>) {
    const optionsChange = vi.fn<(options: Partial<LookbookOptions>) => void>();
    TestBed.createComponent(LookbookSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
