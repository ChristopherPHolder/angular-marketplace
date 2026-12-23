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
  DelegationsSeed,
  provideDelegationsFakes,
} from '@marketplace/organization/delegations/testing';
import { WhoCoversForWhomWidget } from '../who-covers-for-whom-widget/who-covers-for-whom-widget';

describe(WhoCoversForWhomWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountWhoCoversForWhom({
      seed: { approvalRules: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No cover is set');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountWhoCoversForWhom({ seed: { approvalRules: [] } });

    const words = await screen.findByText('No cover is set');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountWhoCoversForWhom({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountWhoCoversForWhom();

    expect(
      (await screen.findAllByText(approvalRuleMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountWhoCoversForWhom({
    seed = { approvalRules: approvalRuleMother.list(4, { status: 'active' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DelegationsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDelegationsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ApprovalRuleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(WhoCoversForWhomWidget);
    return repository;
  }
});
