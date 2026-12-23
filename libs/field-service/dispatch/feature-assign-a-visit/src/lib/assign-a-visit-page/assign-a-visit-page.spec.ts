import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideDispatchFakes } from '@marketplace/field-service/dispatch/testing';
import { AssignAVisitPage } from '../assign-a-visit-page/assign-a-visit-page';

describe(AssignAVisitPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Visit reference': 'Harbour',
      'Technician chosen': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Assign it' }),
    );

    expect(
      await screen.findByText('The technician has the visit.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'field-service/dispatch/assign-a-visit' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Assign it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      'Visit reference': 'Harbour',
      'Technician chosen': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Assign it' }),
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
        provideDispatchFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AssignAVisitPage);
    return api;
  }
});
