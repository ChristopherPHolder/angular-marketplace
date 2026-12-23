import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideAuthenticationLabFakes } from '@marketplace/quality/authentication-lab/testing';
import { IssueAnAuthenticityCardPage } from '../issue-an-authenticity-card-page/issue-an-authenticity-card-page';

describe(IssueAnAuthenticityCardPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Genuine item': 'Harbour',
      'Name of the expert': 'Harbour',
      'Date of examination': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Issue it' }),
    );

    expect(
      await screen.findByText('The card is ready to print.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'quality/authentication-lab/issue-an-authenticity-card' },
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
      'Genuine item': 'Harbour',
      'Name of the expert': 'Harbour',
      'Date of examination': '2026-04-02',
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
        provideAuthenticationLabFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(IssueAnAuthenticityCardPage);
    return api;
  }
});
