import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { savedSearchMother } from '@marketplace/entities/saved-search/testing';
import { provideSavedSearchesFakes } from '@marketplace/search/saved-searches/testing';
import { NewMatchesWidget } from './new-matches-widget';

describe(NewMatchesWidget, () => {
  it('shows only what came since somebody last looked', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({}),
        provideSavedSearchesFakes({
          searches: [savedSearchMother.build({ seenAt: day(10) })],
          listings: [
            listingMother.build({
              id: 'demo:1',
              title: 'Oak table',
              publishedAt: day(11),
            }),
            listingMother.build({
              id: 'demo:2',
              title: 'Old table',
              publishedAt: day(1),
            }),
          ],
        }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(NewMatchesWidget);

    expect(
      await screen.findByRole('link', { name: 'Oak table' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('link', { name: 'Old table' })).toBeNull();
  });

  const day = (number: number) =>
    `2026-05-${String(number).padStart(2, '0')}T12:00:00.000Z`;
});
