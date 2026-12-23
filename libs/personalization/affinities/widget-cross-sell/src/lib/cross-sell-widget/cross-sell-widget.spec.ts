import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { CrossSellWidget } from '../cross-sell-widget/cross-sell-widget';

describe(CrossSellWidget, () => {
  it('has a row for each, below one that names the columns', async () => {
    mountCrossSell();

    expect(await screen.findAllByRole('columnheader')).toHaveLength(3);
    await expect.poll(() => screen.getAllByRole('row').length).toBe(4);
  });

  it('says what matters', async () => {
    mountCrossSell();

    expect((await screen.findAllByText('Bicycle')).length).toBeGreaterThan(0);
  });

  function mountCrossSell(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(CrossSellWidget);
  }
});
