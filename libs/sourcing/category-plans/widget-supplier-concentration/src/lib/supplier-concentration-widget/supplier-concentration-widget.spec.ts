import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { SupplierConcentrationWidget } from '../supplier-concentration-widget/supplier-concentration-widget';

describe(SupplierConcentrationWidget, () => {
  it('numbers the steps in their order', async () => {
    mountSupplierConcentration();

    const steps = await screen.findAllByRole('listitem');
    expect(steps).toHaveLength(3);
    expect(steps[1].textContent).toMatch(/^\s*2\s*Look at their share/);
  });

  it('says what matters', async () => {
    mountSupplierConcentration();

    expect(
      (await screen.findAllByText('Count the suppliers')).length,
    ).toBeGreaterThan(0);
  });

  function mountSupplierConcentration(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(SupplierConcentrationWidget);
  }
});
