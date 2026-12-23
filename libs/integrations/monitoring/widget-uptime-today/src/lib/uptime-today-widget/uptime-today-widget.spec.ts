import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { UptimeTodayWidget } from '../uptime-today-widget/uptime-today-widget';

describe(UptimeTodayWidget, () => {
  it('weighs all parts the same', async () => {
    mountUptimeToday();

    const ring = await screen.findByRole('progressbar');

    await expect.poll(() => ring.getAttribute('aria-valuenow')).toBe('96');
  });

  it('says what matters', async () => {
    mountUptimeToday();

    expect((await screen.findAllByText('Healthy')).length).toBeGreaterThan(0);
  });

  function mountUptimeToday(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(UptimeTodayWidget);
  }
});
