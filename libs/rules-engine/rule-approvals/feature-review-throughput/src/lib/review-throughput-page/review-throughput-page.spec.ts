import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { approvalRuleTitle } from '@marketplace/entities/approval-rule/model';
import {
  ApprovalRuleRepositoryFake,
  approvalRuleMother,
} from '@marketplace/entities/approval-rule/testing';
import {
  RuleApprovalsSeed,
  provideRuleApprovalsFakes,
} from '@marketplace/rules-engine/rule-approvals/testing';
import { ReviewThroughputPage } from '../review-throughput-page/review-throughput-page';

describe(ReviewThroughputPage, () => {
  it('shows the newest', async () => {
    openPage({ approvalRules: [approvalRuleMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          approvalRuleTitle(approvalRuleMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({
      approvalRules: approvalRuleMother.list(3, { status: 'draft' }),
    });

    await expect
      .poll(() =>
        screen
          .getAllByText('Draft')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ approvalRules: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (
        await screen.findAllByText(
          approvalRuleTitle(approvalRuleMother.list(5)[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Rules awaiting approval/ })
      ).getAttribute('href'),
    ).toBe('/wheels/rules-engine/rule-approvals');
  });

  function openPage(seed: RuleApprovalsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideRuleApprovalsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ApprovalRuleRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ReviewThroughputPage);
    return fake;
  }
});
