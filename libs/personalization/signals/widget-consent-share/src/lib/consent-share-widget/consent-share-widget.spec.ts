import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ConsentShareWidget } from '../consent-share-widget/consent-share-widget';

describe(ConsentShareWidget, () => {
  it('names every fact', async () => {
    mountConsentShare();

    expect(await screen.findAllByRole('rowheader')).toHaveLength(3);
  });

  it('says what matters', async () => {
    mountConsentShare();

    expect(
      (await screen.findAllByText('Allowed everything')).length,
    ).toBeGreaterThan(0);
  });

  function mountConsentShare(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ConsentShareWidget);
  }
});
