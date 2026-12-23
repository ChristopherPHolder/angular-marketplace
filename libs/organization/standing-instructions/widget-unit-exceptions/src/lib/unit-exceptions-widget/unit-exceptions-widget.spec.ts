import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { UnitExceptionsWidget } from '../unit-exceptions-widget/unit-exceptions-widget';

describe(UnitExceptionsWidget, () => {
  it('has a row for each, below one that names the columns', async () => {
    mountUnitExceptions();

    expect(await screen.findAllByRole('columnheader')).toHaveLength(3);
    await expect.poll(() => screen.getAllByRole('row').length).toBe(3);
  });

  it('says what matters', async () => {
    mountUnitExceptions();

    expect((await screen.findAllByText('Workshop')).length).toBeGreaterThan(0);
  });

  function mountUnitExceptions(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(UnitExceptionsWidget);
  }
});
