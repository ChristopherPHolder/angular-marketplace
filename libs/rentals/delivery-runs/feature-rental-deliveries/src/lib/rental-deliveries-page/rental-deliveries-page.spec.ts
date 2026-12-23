import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { routeTitle } from '@marketplace/entities/route/model';
import {
  RouteRepositoryFake,
  routeMother,
} from '@marketplace/entities/route/testing';
import {
  DeliveryRunsSeed,
  provideDeliveryRunsFakes,
} from '@marketplace/rentals/delivery-runs/testing';
import { RentalDeliveriesPage } from '../rental-deliveries-page/rental-deliveries-page';

describe(RentalDeliveriesPage, () => {
  it('shows what there is', async () => {
    const routes = routeMother.list(3, {});
    await openPage({ routes });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Rental deliveries',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(routeTitle(routes[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      routes: [
        routeMother.build({ id: 'demo:1', name: 'Lantern' }),
        routeMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ routes: routeMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const routes = routeMother.list(1, {});
    await openPage({ routes }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(RouteRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(routeTitle(routes[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ routes: routeMother.list(2, { status: 'planned' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start the round (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(RouteRepositoryFake)
          .getRoutes()
          .map(({ status }) => status),
      )
      .toEqual(['driving', 'driving']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = routeMother.list(2);
    await openPage(
      {
        routes: [
          { ...first, status: 'planned' },
          { ...second, status: 'driving' },
        ],
      },
      '?status=driving',
    );

    expect(
      (await screen.findAllByText(routeTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(routeTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: DeliveryRunsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideDeliveryRunsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: RentalDeliveriesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(RouteRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
