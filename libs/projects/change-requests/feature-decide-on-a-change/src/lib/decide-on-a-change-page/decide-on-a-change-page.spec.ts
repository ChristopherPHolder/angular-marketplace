import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideChangeRequestsFakes } from '@marketplace/projects/change-requests/testing';
import { DecideOnAChangePage } from '../decide-on-a-change-page/decide-on-a-change-page';

describe(DecideOnAChangePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Request title': 'Harbour', Outcome: 'Accept' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Record the decision' }),
    );

    expect(await screen.findByText('The decision is recorded.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'projects/change-requests/decide-on-a-change' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Record the decision' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Request title': 'Harbour', Outcome: 'Accept' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Record the decision' }),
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
        provideChangeRequestsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(DecideOnAChangePage);
    return api;
  }
});
