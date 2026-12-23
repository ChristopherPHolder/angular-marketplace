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
import { SlowApprovalsWidget } from '../slow-approvals-widget/slow-approvals-widget';

describe(SlowApprovalsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountSlowApprovals({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(approvalRuleMother.list(4).map((one) => one.name)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountSlowApprovals({ label: 'In a tab' });

    await screen.findAllByText(approvalRuleMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Rules with many steps' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountSlowApprovals({
      seed: { approvalRules: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No rule is slow');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSlowApprovals({ seed: { approvalRules: [] } });

    const words = await screen.findByText('No rule is slow');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSlowApprovals({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountSlowApprovals();

    expect(
      (await screen.findAllByText(approvalRuleMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountSlowApprovals({
    seed = {
      approvalRules: approvalRuleMother.list(4, { status: 'active', steps: 7 }),
    },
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
    TestBed.createComponent(SlowApprovalsWidget);
    return repository;
  }
});
