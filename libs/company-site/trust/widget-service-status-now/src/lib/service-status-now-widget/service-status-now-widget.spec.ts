import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ServiceStatusNowWidget } from '../service-status-now-widget/service-status-now-widget';

describe(ServiceStatusNowWidget, () => {
  it('counts what is there', async () => {
    mountServiceStatusNow();

    expect(await screen.findByText('3 of 4')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountServiceStatusNow();

    expect((await screen.findAllByText('Messages')).length).toBeGreaterThan(0);
  });

  function mountServiceStatusNow(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ServiceStatusNowWidget);
  }
});
