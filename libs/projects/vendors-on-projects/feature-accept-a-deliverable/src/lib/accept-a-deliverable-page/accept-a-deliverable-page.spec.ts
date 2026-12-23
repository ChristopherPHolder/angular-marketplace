import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideVendorsOnProjectsFakes } from '@marketplace/projects/vendors-on-projects/testing';
import { AcceptADeliverablePage } from '../accept-a-deliverable-page/accept-a-deliverable-page';

describe(AcceptADeliverablePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Deliverable: 'Harbour',
      'Delivering vendor': 'Harbour',
      Verdict: 'Accepted',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Accept it' }),
    );

    expect(
      await screen.findByText('The acceptance is recorded.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'projects/vendors-on-projects/accept-a-deliverable' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Accept it' }),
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
      Deliverable: 'Harbour',
      'Delivering vendor': 'Harbour',
      Verdict: 'Accepted',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Accept it' }),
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
        provideVendorsOnProjectsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AcceptADeliverablePage);
    return api;
  }
});
