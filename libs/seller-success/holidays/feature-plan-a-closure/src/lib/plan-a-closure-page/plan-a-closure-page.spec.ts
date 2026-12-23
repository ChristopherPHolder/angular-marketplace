import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideHolidaysFakes } from '@marketplace/seller-success/holidays/testing';
import { PlanAClosurePage } from '../plan-a-closure-page/plan-a-closure-page';

describe(PlanAClosurePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'First day': '2026-04-02', 'Last day': '2026-04-02' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Plan it' }),
    );

    expect(
      await screen.findByText('Your closure is planned. Buyers see it.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'seller-success/holidays/plan-a-closure',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Plan it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'First day': '2026-04-02', 'Last day': '2026-04-02' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Plan it' }),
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
        provideHolidaysFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(PlanAClosurePage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
    return api;
  }
});
