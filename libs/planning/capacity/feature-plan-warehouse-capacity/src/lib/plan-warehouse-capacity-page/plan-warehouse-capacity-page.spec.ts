import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCapacityFakes } from '@marketplace/planning/capacity/testing';
import { PlanWarehouseCapacityPage } from '../plan-warehouse-capacity-page/plan-warehouse-capacity-page';

describe(PlanWarehouseCapacityPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Warehouse name': 'Harbour', Month: '2026-04-02' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the plan' }),
    );

    expect(await screen.findByText('The plan is saved.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'planning/capacity/plan-warehouse-capacity' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the plan' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Warehouse name': 'Harbour', Month: '2026-04-02' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the plan' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideCapacityFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(PlanWarehouseCapacityPage);
    return api;
  }
});
