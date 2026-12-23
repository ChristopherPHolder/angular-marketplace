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
import { provideApprovalRulesFakes } from '@marketplace/organization/approval-rules/testing';
import { TestAnApprovalRulePage } from '../test-an-approval-rule-page/test-an-approval-rule-page';

describe(TestAnApprovalRulePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ Amount: 5, Unit: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Run the test' }),
    );

    expect(
      await screen.findByText('This is who would approve.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'organization/approval-rules/test-an-approval-rule',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Run the test' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ Amount: 5, Unit: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Run the test' }),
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
        provideApprovalRulesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(TestAnApprovalRulePage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
