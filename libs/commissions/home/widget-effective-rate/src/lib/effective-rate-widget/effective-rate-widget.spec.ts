import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { EffectiveRateWidget } from '../effective-rate-widget/effective-rate-widget';

describe(EffectiveRateWidget, () => {
  it('names every fact', async () => {
    mountEffectiveRate();

    expect(await screen.findAllByRole('rowheader')).toHaveLength(3);
  });

  it('says what matters', async () => {
    mountEffectiveRate();

    expect((await screen.findAllByText('Listed rate')).length).toBeGreaterThan(
      0,
    );
  });

  function mountEffectiveRate(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(EffectiveRateWidget);
  }
});
