import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideSeatingFakes } from '@marketplace/product/seating/testing';
import { SeatMapWidget } from '../seat-map-widget/seat-map-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'seat-blocks': [
      'Stalls | 50 | 45 | Close to the stage, flat floor',
      'Left circle | 18 | 60 | Raised, a view from the side',
      'Right circle | 82 | 60 | Raised, a view from the side',
      'Balcony | 50 | 85 | Steep, the whole stage in view',
    ],
  },
});

describe(SeatMapWidget, () => {
  it('explains every number', async () => {
    mountSeatMap();

    const parts = await screen.findAllByRole('listitem');
    expect(parts).toHaveLength(4);
    expect(parts[1].textContent).toContain('Raised, a view from the side');
  });

  it('has a pin for every number, where it belongs', async () => {
    mountSeatMap();

    const pin = await screen.findByText('2', { selector: '.pin' });
    expect(pin.style.insetInlineStart).toBe('18%');
    expect(pin.style.insetBlockStart).toBe('60%');
  });

  function mountSeatMap(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideSeatingFakes({ listings: [listing] }),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(SeatMapWidget);
  }
});
