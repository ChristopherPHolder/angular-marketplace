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
import { listingMother } from '@marketplace/entities/listing/testing';
import { SearchHeroOptions } from '../search-hero-options';
import { SearchHeroSettings } from '../search-hero-settings/search-hero-settings';
import { SearchHeroWidget } from '../search-hero-widget/search-hero-widget';

describe(SearchHeroWidget, () => {
  it.each(['centred', 'split', 'with-map'])(
    'says what matters as “%s”',
    async (design) => {
      mountSearchHero({ design });

      expect((await screen.findAllByRole('search')).length).toBeGreaterThan(0);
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

  function mountSearchHero({
    seed = { listings: listingMother.list(4, { status: 'live' }) },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: HeroesSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHeroesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(SearchHeroWidget);
  }

  function mountSettings(options: Partial<SearchHeroOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<SearchHeroOptions>) => void>();
    TestBed.createComponent(SearchHeroSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
