import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoticesFakes } from '@marketplace/blocks/notices/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { NotFoundWidget } from '../not-found-widget/not-found-widget';

describe(NotFoundWidget, () => {
  it('leads to something that exists', async () => {
    mountNotFound();

    const [listing] = listingMother.list(1);
    expect(
      await screen.findByRole('link', { name: listing.title }),
    ).toHaveProperty('pathname', '/wheels/listing/details/demo:1');
    expect(screen.getByRole('search')).toBeInstanceOf(HTMLElement);
  });

  function mountNotFound(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideNoticesFakes({
          listings: listingMother.list(4, { status: 'live' }),
        }),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(NotFoundWidget);
  }
});
