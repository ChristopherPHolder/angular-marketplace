import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CategoryRepositoryFake,
  categoryMother,
} from '@marketplace/entities/category/testing';
import {
  QuerySeed,
  provideQueryFakes,
} from '@marketplace/search/query/testing';
import { SuggestionsOptions } from '../suggestions-options';
import { SuggestionsSettings } from '../suggestions-settings/suggestions-settings';
import { SuggestionsWidget } from '../suggestions-widget/suggestions-widget';

const categories = [
  categoryMother.build({
    id: 'demo:1',
    name: 'Bikes',
    status: 'visible',
    listings: 48,
  }),
  categoryMother.build({
    id: 'demo:2',
    name: 'Parts',
    status: 'visible',
    listings: 31,
  }),
];

describe(SuggestionsWidget, () => {
  it('offers what others search that begins like it', async () => {
    mountSuggestions();
    expect(screen.queryByText('Road bike')).toBeNull();

    await TestBed.inject(Router).navigateByUrl('/?q=road');

    const link = await screen.findByRole('link', { name: 'Road bike' });
    expect(link.getAttribute('href')).toBe(
      '/wheels/search/results/results?q=Road%20bike',
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountSuggestions({ seed: { categories: [] } });

    const words = await screen.findByText('Nothing comes to mind right now');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSuggestions({
      seed: { categories: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('Nothing comes to mind right now');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSuggestions({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['text', 'with-images'])(
    'says what matters as “%s”',
    async (design) => {
      mountSuggestions({ design });

      expect((await screen.findAllByText('Bikes')).length).toBeGreaterThan(0);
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

  function mountSuggestions({
    seed = { categories },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: QuerySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideQueryFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CategoryRepositoryFake);
    repository.refuse(refusal);
    TestBed.inject(ApiClientFake).onGet('markets/wheels/suggestions', [
      'Road bike',
      'Road bike helmet',
    ]);
    TestBed.createComponent(SuggestionsWidget);
    return repository;
  }

  function mountSettings(options: Partial<SuggestionsOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<SuggestionsOptions>) => void>();
    TestBed.createComponent(SuggestionsSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
