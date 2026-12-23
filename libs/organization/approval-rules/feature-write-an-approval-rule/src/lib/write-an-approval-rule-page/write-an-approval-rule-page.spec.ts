import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { ApprovalRuleRepositoryFake } from '@marketplace/entities/approval-rule/testing';
import { provideApprovalRulesFakes } from '@marketplace/organization/approval-rules/testing';
import { WriteAnApprovalRulePage } from '../write-an-approval-rule-page/write-an-approval-rule-page';

describe(WriteAnApprovalRulePage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({
      Name: 'Harbour',
      About: 'Orders',
      'From this amount': 5,
      'Signatures needed': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the rule' }),
    );

    expect(
      await screen.findByText('The rule applies to new requests.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      TestBed.inject(ApprovalRuleRepositoryFake).getApprovalRules(),
    ).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the rule' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(
      TestBed.inject(ApprovalRuleRepositoryFake).getApprovalRules(),
    ).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(ApprovalRuleRepositoryFake).refuse(503);
    await fillInForm({
      Name: 'Harbour',
      About: 'Orders',
      'From this amount': 5,
      'Signatures needed': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the rule' }),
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
        provideApprovalRulesFakes({ approvalRules: [] }),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(WriteAnApprovalRulePage);
  }
});
