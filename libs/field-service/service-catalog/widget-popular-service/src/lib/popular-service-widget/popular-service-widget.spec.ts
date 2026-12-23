import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { planTitle } from '@marketplace/entities/plan/model';
import {
  PlanRepositoryFake,
  planMother,
} from '@marketplace/entities/plan/testing';
import {
  ServiceCatalogSeed,
  provideServiceCatalogFakes,
} from '@marketplace/field-service/service-catalog/testing';
import { PopularServiceWidget } from '../popular-service-widget/popular-service-widget';

const chosenPlan = planMother.build({ id: 'demo:1', status: 'offered' });

describe(PopularServiceWidget, () => {
  it('leads to all about it', async () => {
    mountPopularService();

    const link = await screen.findByRole('link', {
      name: 'Open a service to offer',
    });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/field-service/service-catalog');
  });

  it('disappears when there is nothing to show', async () => {
    mountPopularService({
      seed: { plans: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No service is offered');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPopularService({ seed: { plans: [] } });

    const words = await screen.findByText('No service is offered');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPopularService({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPopularService();

    expect(
      (await screen.findAllByText(planTitle(chosenPlan))).length,
    ).toBeGreaterThan(0);
  });

  function mountPopularService({
    seed = { plans: [chosenPlan] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ServiceCatalogSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideServiceCatalogFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PlanRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PopularServiceWidget);
    return repository;
  }
});
