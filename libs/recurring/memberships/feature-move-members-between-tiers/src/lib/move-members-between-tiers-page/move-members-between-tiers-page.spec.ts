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
import { provideMembershipsFakes } from '@marketplace/recurring/memberships/testing';
import { MoveMembersBetweenTiersPage } from '../move-members-between-tiers-page/move-members-between-tiers-page';

describe(MoveMembersBetweenTiersPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'From tier': 'Harbour',
      'To tier': 'Harbour',
      'Members’ e-mails, one per line': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Move them' }),
    );

    expect(
      await screen.findByText('Moved. They see their new benefits.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'recurring/memberships/move-members-between-tiers',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Move them' }),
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
      'From tier': 'Harbour',
      'To tier': 'Harbour',
      'Members’ e-mails, one per line': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Move them' }),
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
        provideMembershipsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(MoveMembersBetweenTiersPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
