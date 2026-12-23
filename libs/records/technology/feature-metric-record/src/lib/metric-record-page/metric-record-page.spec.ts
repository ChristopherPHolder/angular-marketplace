import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { metricTitle } from '@marketplace/entities/metric/model';
import {
  metricMother,
  provideMetricRepositoryFake,
  MetricRepositoryFake,
} from '@marketplace/entities/metric/testing';
import { MetricRecordPage } from './metric-record-page';

describe(MetricRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = metricMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideMetricRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(MetricRepositoryFake).setMetrics([one]);
    TestBed.createComponent(MetricRecordPage);

    expect(
      (await screen.findAllByText(metricTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
