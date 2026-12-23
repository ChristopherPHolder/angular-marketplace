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
import { provideKeysAndBadgesFakes } from '@marketplace/facilities/keys-and-badges/testing';
import { IssueABadgePage } from '../issue-a-badge-page/issue-a-badge-page';

describe(IssueABadgePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Holder name': 'Harbour',
      'Badge number': 'Harbour',
      'Access level': 'Office',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Issue it' }),
    );

    expect(await screen.findByText('The badge is active.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'facilities/keys-and-badges/issue-a-badge',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Issue it' }),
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
      'Holder name': 'Harbour',
      'Badge number': 'Harbour',
      'Access level': 'Office',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Issue it' }),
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
        provideKeysAndBadgesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(IssueABadgePage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
