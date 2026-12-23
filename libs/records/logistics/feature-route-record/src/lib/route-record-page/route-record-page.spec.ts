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
import { routeTitle } from '@marketplace/entities/route/model';
import {
  routeMother,
  provideRouteRepositoryFake,
  RouteRepositoryFake,
} from '@marketplace/entities/route/testing';
import { RouteRecordPage } from './route-record-page';

describe(RouteRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = routeMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideRouteRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(RouteRepositoryFake).setRoutes([one]);
    TestBed.createComponent(RouteRecordPage);

    expect(
      (await screen.findAllByText(routeTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
