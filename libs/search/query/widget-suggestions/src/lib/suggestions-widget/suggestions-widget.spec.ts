import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { categoryMother } from '@marketplace/entities/category/testing';
import { provideQueryFakes } from '@marketplace/search/query/testing';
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

  it.each(['text', 'with-images'])(
    'says what matters as “%s”',
    async (design) => {
      mountSuggestions({ design });

      expect((await screen.findAllByText('Bikes')).length).toBeGreaterThan(0);
    },
  );

  function mountSuggestions(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideQueryFakes({ categories }),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onGet('markets/wheels/suggestions', [
      'Road bike',
      'Road bike helmet',
    ]);
    TestBed.createComponent(SuggestionsWidget);
  }
});
