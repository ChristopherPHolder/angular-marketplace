import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { TopRequestsWidget } from '../top-requests-widget/top-requests-widget';

describe(TopRequestsWidget, () => {
  it('starts with the largest', async () => {
    mountTopRequests();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(4);
    expect(rows[0].textContent).toContain('Bulk price changes');
  });

  function mountTopRequests(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(TopRequestsWidget);
  }
});
