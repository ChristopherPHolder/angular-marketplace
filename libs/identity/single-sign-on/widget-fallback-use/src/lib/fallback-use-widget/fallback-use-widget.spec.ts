import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { FallbackUseWidget } from '../fallback-use-widget/fallback-use-widget';

describe(FallbackUseWidget, () => {
  it('names every fact', async () => {
    mountFallbackUse();

    expect(await screen.findAllByRole('rowheader')).toHaveLength(3);
  });

  it('says what matters', async () => {
    mountFallbackUse();

    expect(
      (await screen.findAllByText('Sign-ins through a provider')).length,
    ).toBeGreaterThan(0);
  });

  function mountFallbackUse(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(FallbackUseWidget);
  }
});
