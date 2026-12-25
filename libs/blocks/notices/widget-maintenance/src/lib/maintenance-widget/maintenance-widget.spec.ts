import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoticesFakes } from '@marketplace/blocks/notices/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { MaintenanceWidget } from '../maintenance-widget/maintenance-widget';

describe(MaintenanceWidget, () => {
  it('counts down to when it opens again', async () => {
    mountMaintenance({
      options: { until: new Date(Date.now() + 7_200_000).toISOString() },
    });

    expect(await screen.findByText('Open again in')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('has a way in once that time has come', async () => {
    mountMaintenance({ options: { until: '2020-01-01T00:00:00Z' } });

    expect(
      await screen.findByRole('button', { name: 'Try again' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says nothing about a time nobody knows', async () => {
    mountMaintenance();

    await screen.findByText('We are tidying up');
    expect(screen.queryByText('Open again in')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull();
  });

  function mountMaintenance(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideNoticesFakes({}),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(MaintenanceWidget);
  }
});
