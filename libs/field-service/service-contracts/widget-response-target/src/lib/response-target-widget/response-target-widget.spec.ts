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
  ServiceContractsSeed,
  provideServiceContractsFakes,
} from '@marketplace/field-service/service-contracts/testing';
import { ResponseTargetWidget } from '../response-target-widget/response-target-widget';

describe(ResponseTargetWidget, () => {
  it('shows no more than the market wants', async () => {
    mountResponseTarget({ options: { count: 2 } });

    await screen.findAllByText(planMother.list(1)[0].name);
    expect(screen.queryByText(planMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountResponseTarget({ label: 'In a tab' });

    await screen.findAllByText(planMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Promised service levels' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountResponseTarget({
      seed: { plans: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No plan is offered');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountResponseTarget({ seed: { plans: [] } });

    const words = await screen.findByText('No plan is offered');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountResponseTarget({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountResponseTarget();

    expect(
      (await screen.findAllByText(planMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountResponseTarget({
    seed = { plans: planMother.list(4, { status: 'offered' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ServiceContractsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideServiceContractsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PlanRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ResponseTargetWidget);
    return repository;
  }
});
