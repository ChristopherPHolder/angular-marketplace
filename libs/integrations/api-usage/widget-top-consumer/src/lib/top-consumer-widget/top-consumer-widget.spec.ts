import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { TopConsumerWidget } from '../top-consumer-widget/top-consumer-widget';

describe(TopConsumerWidget, () => {
  it('starts with the largest', async () => {
    mountTopConsumer();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(4);
    expect(rows[0].textContent).toContain('Mobile app');
  });

  function mountTopConsumer(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(TopConsumerWidget);
  }
});
