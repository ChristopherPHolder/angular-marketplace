import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  HeroesSeed,
  provideHeroesFakes,
} from '@marketplace/blocks/heroes/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { categoryMother } from '@marketplace/entities/category/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { SearchHeroOptions } from '../search-hero-options';
import { SearchHeroSettings } from '../search-hero-settings/search-hero-settings';
import { SearchHeroWidget } from '../search-hero-widget/search-hero-widget';

describe(SearchHeroWidget, () => {
  it('puts the words of a sentence together', async () => {
    mountSearchHero({
      design: 'conversational',
      seed: {
        categories: [
          categoryMother.build({ status: 'visible', name: 'Garden' }),
        ],
      },
    });
    TestBed.inject(Router).resetConfig([{ path: '**', children: [] }]);
    const user = userEvent.setup();

    await user.type(
      await screen.findByRole('textbox', { name: 'What it is' }),
      'bench',
    );
    await screen.findByRole('option', { name: 'Garden' });
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'What kind' }),
      'Garden',
    );
    await user.click(screen.getByRole('button', { name: /Show me/ }));

    await expect
      .poll(() => TestBed.inject(Router).url)
      .toBe('/wheels/search/results?q=bench%20Garden');
  });

  it('leads to the categories', async () => {
    mountSearchHero({ design: 'with-categories' });

    const [first] = categoryMother.list(1);
    expect(
      await screen.findByRole('link', { name: new RegExp(first.name) }),
    ).toHaveProperty(
      'pathname',
      `/wheels/discovery/categories/category/${first.id}`,
    );
  });

  it.each([
    'centred',
    'split',
    'with-categories',
    'with-map',
    'conversational',
  ])('says what matters as “%s”', async (design) => {
    mountSearchHero({ design });

    expect((await screen.findAllByRole('search')).length).toBeGreaterThan(0);
  });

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
    seed = {
      categories: categoryMother.list(4, { status: 'visible' }),
      listings: listingMother.list(4, { status: 'live' }),
    },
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
