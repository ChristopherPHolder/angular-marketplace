import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ExternalSharesWidget } from '../external-shares-widget/external-shares-widget';

describe(ExternalSharesWidget, () => {
  it('has a row for each, below one that names the columns', async () => {
    mountExternalShares();

    expect(await screen.findAllByRole('columnheader')).toHaveLength(3);
    await expect.poll(() => screen.getAllByRole('row').length).toBe(3);
  });

  it('says what matters', async () => {
    mountExternalShares();

    expect(
      (await screen.findAllByText('Delivery times')).length,
    ).toBeGreaterThan(0);
  });

  function mountExternalShares(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ExternalSharesWidget);
  }
});
