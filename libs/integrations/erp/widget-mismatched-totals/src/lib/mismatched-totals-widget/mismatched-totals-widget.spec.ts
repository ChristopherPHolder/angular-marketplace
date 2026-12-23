import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { MismatchedTotalsWidget } from '../mismatched-totals-widget/mismatched-totals-widget';

describe(MismatchedTotalsWidget, () => {
  it('names every fact', async () => {
    mountMismatchedTotals();

    expect(await screen.findAllByRole('rowheader')).toHaveLength(3);
  });

  it('says what matters', async () => {
    mountMismatchedTotals();

    expect(
      (await screen.findAllByText('Orders compared')).length,
    ).toBeGreaterThan(0);
  });

  function mountMismatchedTotals(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(MismatchedTotalsWidget);
  }
});
