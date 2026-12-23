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
import { provideBirthdaysFakes } from '@marketplace/rewards/birthdays/testing';
import { ExcludeMembersPage } from '../exclude-members-page/exclude-members-page';

describe(ExcludeMembersPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Member e-mail': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Exclude them' }),
    );

    expect(
      await screen.findByText('They get no more milestone messages.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'rewards/birthdays/exclude-members', about: 'demo:4' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Exclude them' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Member e-mail': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Exclude them' }),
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
        provideBirthdaysFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ExcludeMembersPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
