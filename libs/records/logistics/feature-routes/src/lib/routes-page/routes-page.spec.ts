import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { routeTitle } from '@marketplace/entities/route/model';
import {
  routeMother,
  provideRouteRepositoryFake,
  RouteRepositoryFake,
} from '@marketplace/entities/route/testing';
import { RoutesPage } from './routes-page';

describe(RoutesPage, () => {
  it('shows what there is', async () => {
    const one = routeMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideRouteRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(RouteRepositoryFake).setRoutes([one]);
    TestBed.createComponent(RoutesPage);

    expect(
      (await screen.findAllByText(routeTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
