import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ApprovalRuleRepositoryFake,
  approvalRuleMother,
} from '@marketplace/entities/approval-rule/testing';
import {
  ApprovalRulesSeed,
  provideApprovalRulesFakes,
} from '@marketplace/organization/approval-rules/testing';
import { RuleConflictsWidget } from '../rule-conflicts-widget/rule-conflicts-widget';

describe(RuleConflictsWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountRuleConflicts({
      seed: { approvalRules: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No rule waits');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRuleConflicts({ seed: { approvalRules: [] } });

    const words = await screen.findByText('No rule waits');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRuleConflicts({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountRuleConflicts();

    expect(
      (await screen.findAllByText(approvalRuleMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountRuleConflicts({
    seed = { approvalRules: approvalRuleMother.list(4, { status: 'draft' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ApprovalRulesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideApprovalRulesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ApprovalRuleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RuleConflictsWidget);
    return repository;
  }
});
