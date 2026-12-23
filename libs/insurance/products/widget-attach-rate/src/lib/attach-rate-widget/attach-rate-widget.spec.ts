import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PlanRepositoryFake,
  planMother,
} from '@marketplace/entities/plan/testing';
import {
  ProductsSeed,
  provideProductsFakes,
} from '@marketplace/insurance/products/testing';
import { AttachRateWidget } from '../attach-rate-widget/attach-rate-widget';

const plansInTest = [
  planMother.build({ id: 'demo:1', name: 'Screen cover', subscribers: 830 }),
  planMother.build({ id: 'demo:2', name: 'Bike theft', subscribers: 420 }),
  planMother.build({ id: 'demo:3', name: 'Travel', subscribers: 160 }),
];

describe(AttachRateWidget, () => {
  it('starts with the largest', async () => {
    mountAttachRate();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Screen cover');
  });

  it('disappears when there is nothing to show', async () => {
    mountAttachRate({ seed: { plans: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No plans yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountAttachRate({ seed: { plans: [] } });

    const words = await screen.findByText('No plans yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAttachRate({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountAttachRate({
    seed = { plans: plansInTest },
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
    TestBed.createComponent(AttachRateWidget);
    return repository;
  }
});
