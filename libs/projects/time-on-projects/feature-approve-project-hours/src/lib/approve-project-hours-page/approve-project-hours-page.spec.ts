import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideTimeOnProjectsFakes } from '@marketplace/projects/time-on-projects/testing';
import { ApproveProjectHoursPage } from '../approve-project-hours-page/approve-project-hours-page';

describe(ApproveProjectHoursPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Person whose week it is': 'Harbour',
      'Week starting': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Approve' }),
    );

    expect(await screen.findByText('The hours are approved.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'projects/time-on-projects/approve-project-hours' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Approve' }),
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
      'Person whose week it is': 'Harbour',
      'Week starting': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Approve' }),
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
        provideTimeOnProjectsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ApproveProjectHoursPage);
    return api;
  }
});
