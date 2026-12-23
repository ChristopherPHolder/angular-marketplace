import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideMilestonesFakes } from '@marketplace/projects/milestones/testing';
import { MoveAMilestonePage } from '../move-a-milestone-page/move-a-milestone-page';

describe(MoveAMilestonePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Milestone name': 'Harbour',
      'New date': '2026-04-02',
      'What caused the change?': 'Scope',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Move the date' }),
    );

    expect(
      await screen.findByText('The new date is set and the team is told.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'projects/milestones/move-a-milestone' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Move the date' }),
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
      'Milestone name': 'Harbour',
      'New date': '2026-04-02',
      'What caused the change?': 'Scope',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Move the date' }),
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
        provideMilestonesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(MoveAMilestonePage);
    return api;
  }
});
