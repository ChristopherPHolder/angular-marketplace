import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ExposureWidget } from '../exposure-widget/exposure-widget';

describe(ExposureWidget, () => {
  it('starts with the largest', async () => {
    mountExposure();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Open disputes');
  });

  function mountExposure(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ExposureWidget);
  }
});
