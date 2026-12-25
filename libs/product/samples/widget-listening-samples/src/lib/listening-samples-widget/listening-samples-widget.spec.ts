import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideSamplesFakes } from '@marketplace/product/samples/testing';
import { ListeningSamplesWidget } from '../listening-samples-widget/listening-samples-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'listening-samples': [
      'Clean tone | /samples/clean.mp3 | 0:30',
      'With the pedal | /samples/pedal.mp3 | 0:45',
      'Full volume | /samples/loud.mp3 | 0:20',
    ],
  },
});

describe(ListeningSamplesWidget, () => {
  it('has something to play, with its name below it', async () => {
    mountListeningSamples();

    const figures = await screen.findAllByRole('figure');
    expect(figures).toHaveLength(3);
    expect(figures[0].textContent).toContain('Clean tone');
    expect(figures[0].querySelector('audio')).toBeInstanceOf(HTMLElement);
  });

  function mountListeningSamples({ ...placed }: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideSamplesFakes({ listings: [listing] }),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ListeningSamplesWidget);
  }
});
