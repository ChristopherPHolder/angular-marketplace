import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { TrustedFlaggersWidget } from '../trusted-flaggers-widget/trusted-flaggers-widget';

describe(TrustedFlaggersWidget, () => {
  it('starts with the largest', async () => {
    mountTrustedFlaggers();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(4);
    expect(rows[0].textContent).toContain('Consumer protection centre');
  });

  function mountTrustedFlaggers(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(TrustedFlaggersWidget);
  }
});
