import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlanStatus, planTitle } from '@marketplace/entities/plan/model';
import {
  PlanRepositoryFake,
  planMother,
} from '@marketplace/entities/plan/testing';
import { providePreventiveFakes } from '@marketplace/facilities/preventive/testing';
import { MaintenanceSchedulePage } from '../maintenance-schedule-page/maintenance-schedule-page';

describe(MaintenanceSchedulePage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect((await screen.findAllByText(planTitle(ONE))).length).toBeGreaterThan(
      0,
    );
    await expect.poll(() => document.title).toContain(planTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect((await screen.findAllByText(planTitle(ONE))).length).toBeGreaterThan(
      0,
    );
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'draft' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Offer it' }),
    );

    await expect
      .poll(() => fake.getPlans())
      .toMatchObject([{ status: 'offered' }]);
  });

  const ONE = planMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: PlanStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        providePreventiveFakes({ plans: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(PlanRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(MaintenanceSchedulePage);
    return fake;
  }
});
