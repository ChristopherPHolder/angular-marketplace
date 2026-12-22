import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  HeroesSeed,
  provideHeroesFakes,
} from '@marketplace/blocks/heroes/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { ProductHeroOptions } from '../product-hero-options';
import { ProductHeroSettings } from '../product-hero-settings/product-hero-settings';
import { ProductHeroWidget } from '../product-hero-widget/product-hero-widget';

describe(ProductHeroWidget, () => {
  it('leads to what it shows', async () => {
    mountProductHero();

    expect(
      await screen.findByRole('link', { name: 'Have a closer look' }),
    ).toHaveProperty('pathname', '/wheels/listing/details/demo:1');
  });

  it('disappears when there is nothing to show', async () => {
    mountProductHero({ seed: { listings: [] } });

    const words = await screen.findByText('Nothing for sale right now');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountProductHero({ seed: { listings: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('Nothing for sale right now');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountProductHero({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['single', 'trio', 'hotspots', 'exploded-view'])(
    'says what matters as “%s”',
    async (design) => {
      mountProductHero({ design });

      expect(
        (await screen.findAllByText(listingMother.list(1)[0].title)).length,
      ).toBeGreaterThan(0);
    },
  );

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ 'Text of the button': 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ label: 'Something of our own' });
  });

  function mountProductHero({
    seed = {
      listings: listingMother.list(4, { status: 'live', favorites: 9 }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HeroesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHeroesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ProductHeroWidget);
    return repository;
  }

  function mountSettings(options: Partial<ProductHeroOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<ProductHeroOptions>) => void>();
    TestBed.createComponent(ProductHeroSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
