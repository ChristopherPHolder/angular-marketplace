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
  ProductsSeed,
  provideProductsFakes,
} from '@marketplace/insurance/products/testing';
import { BestSellerWidget } from '../best-seller-widget/best-seller-widget';

const chosenPlan = planMother.build({ id: 'demo:1', status: 'offered' });

describe(BestSellerWidget, () => {
  it('leads to all about it', async () => {
    mountBestSeller();

    const link = await screen.findByRole('link', { name: 'Open the product' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/insurance/products/cover-product/demo:1');
  });

  it('disappears when there is nothing to show', async () => {
    mountBestSeller({ seed: { plans: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No plan is offered');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBestSeller({ seed: { plans: [] } });

    const words = await screen.findByText('No plan is offered');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBestSeller({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountBestSeller();

    expect(
      (await screen.findAllByText(planTitle(chosenPlan))).length,
    ).toBeGreaterThan(0);
  });

  function mountBestSeller({
    seed = { plans: [chosenPlan] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ProductsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideProductsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PlanRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BestSellerWidget);
    return repository;
  }
});
