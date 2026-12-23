import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { providePreventiveFakes } from '@marketplace/facilities/preventive/testing';
import { SkipAServicePage } from '../skip-a-service-page/skip-a-service-page';

describe(SkipAServicePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Schedule name': 'Harbour',
      'Planned day': '2026-04-02',
      Reason: 'Not in use',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Skip it' }),
    );

    expect(
      await screen.findByText('The service is skipped, with your reason.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'facilities/preventive/skip-a-service' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Skip it' }),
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
      'Schedule name': 'Harbour',
      'Planned day': '2026-04-02',
      Reason: 'Not in use',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Skip it' }),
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
        providePreventiveFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SkipAServicePage);
    return api;
  }
});
