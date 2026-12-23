import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { FreeAllowanceWidget } from '../free-allowance-widget/free-allowance-widget';

describe(FreeAllowanceWidget, () => {
  it('weighs all parts the same', async () => {
    mountFreeAllowance();

    const ring = await screen.findByRole('progressbar');

    await expect.poll(() => ring.getAttribute('aria-valuenow')).toBe('75');
  });

  it('says what matters', async () => {
    mountFreeAllowance();

    expect(
      (await screen.findAllByText('Nearly used up')).length,
    ).toBeGreaterThan(0);
  });

  function mountFreeAllowance(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(FreeAllowanceWidget);
  }
});
