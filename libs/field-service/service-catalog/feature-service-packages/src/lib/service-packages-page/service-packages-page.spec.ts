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
import { planTitle } from '@marketplace/entities/plan/model';
import {
  PlanRepositoryFake,
  planMother,
} from '@marketplace/entities/plan/testing';
import {
  ServiceCatalogSeed,
  provideServiceCatalogFakes,
} from '@marketplace/field-service/service-catalog/testing';
import { ServicePackagesPage } from '../service-packages-page/service-packages-page';

describe(ServicePackagesPage, () => {
  it('shows what there is', async () => {
    const plans = planMother.list(3, {});
    await openPage({ plans });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Service packages',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(planTitle(plans[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      plans: [
        planMother.build({ id: 'demo:1', name: 'Lantern' }),
        planMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ plans: planMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const plans = planMother.list(1, {});
    await openPage({ plans }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(PlanRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(planTitle(plans[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ plans: planMother.list(2, { status: 'draft' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Offer it (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(PlanRepositoryFake)
          .getPlans()
          .map(({ status }) => status),
      )
      .toEqual(['offered', 'offered']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = planMother.list(2);
    await openPage(
      {
        plans: [
          { ...first, status: 'draft' },
          { ...second, status: 'offered' },
        ],
      },
      '?status=offered',
    );

    expect(
      (await screen.findAllByText(planTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(planTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: ServiceCatalogSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideServiceCatalogFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: ServicePackagesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(PlanRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
