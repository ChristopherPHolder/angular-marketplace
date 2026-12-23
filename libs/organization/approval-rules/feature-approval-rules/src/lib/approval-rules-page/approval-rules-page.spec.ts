import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { approvalRuleTitle } from '@marketplace/entities/approval-rule/model';
import {
  ApprovalRuleRepositoryFake,
  approvalRuleMother,
} from '@marketplace/entities/approval-rule/testing';
import {
  ApprovalRulesSeed,
  provideApprovalRulesFakes,
} from '@marketplace/organization/approval-rules/testing';
import { ApprovalRulesPage } from '../approval-rules-page/approval-rules-page';

describe(ApprovalRulesPage, () => {
  it('shows what there is', async () => {
    const approvalRules = approvalRuleMother.list(3, {});
    await openPage({ approvalRules });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Approval rules' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(approvalRuleTitle(approvalRules[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      approvalRules: [
        approvalRuleMother.build({ id: 'demo:1', name: 'Lantern' }),
        approvalRuleMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { approvalRules: approvalRuleMother.list(2, {}) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const approvalRules = approvalRuleMother.list(1, {});
    await openPage({ approvalRules }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ApprovalRuleRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(approvalRuleTitle(approvalRules[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = approvalRuleMother.list(2);
    await openPage(
      {
        approvalRules: [
          { ...first, status: 'draft' },
          { ...second, status: 'active' },
        ],
      },
      '?status=active',
    );

    expect(
      (await screen.findAllByText(approvalRuleTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(approvalRuleTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: ApprovalRulesSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideApprovalRulesFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: ApprovalRulesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ApprovalRuleRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
