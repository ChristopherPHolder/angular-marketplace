import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { DropOffStepWidget } from '../drop-off-step-widget/drop-off-step-widget';

describe(DropOffStepWidget, () => {
  it('starts with the largest', async () => {
    mountDropOffStep();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(4);
    expect(rows[0].textContent).toContain('Choose delivery');
  });

  function mountDropOffStep(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(DropOffStepWidget);
  }
});
