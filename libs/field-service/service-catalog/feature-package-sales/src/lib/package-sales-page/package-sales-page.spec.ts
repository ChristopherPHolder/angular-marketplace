import { Service } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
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
import { PackageSalesPage } from '../package-sales-page/package-sales-page';

describe(PackageSalesPage, () => {
  it('shows the newest', async () => {
    openPage({ plans: [planMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          planTitle(planMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ plans: planMother.list(3, { status: 'draft' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Draft')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ plans: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(planTitle(planMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Service packages/ })
      ).getAttribute('href'),
    ).toBe('/wheels/field-service/service-catalog');
  });

  function openPage(seed: ServiceCatalogSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideServiceCatalogFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(PlanRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(PackageSalesPage);
    return fake;
  }
});
