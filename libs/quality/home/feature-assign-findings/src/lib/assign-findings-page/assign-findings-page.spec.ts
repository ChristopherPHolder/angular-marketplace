import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideHomeFakes } from '@marketplace/quality/home/testing';
import { AssignFindingsPage } from '../assign-findings-page/assign-findings-page';

describe(AssignFindingsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Finding numbers': 'Close to the water, if possible',
      Owner: 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Assign' }),
    );

    expect(await screen.findByText('The owners are told.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'quality/home/assign-findings' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Assign' }),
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
      'Finding numbers': 'Close to the water, if possible',
      Owner: 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Assign' }),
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
        provideHomeFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AssignFindingsPage);
    return api;
  }
});
