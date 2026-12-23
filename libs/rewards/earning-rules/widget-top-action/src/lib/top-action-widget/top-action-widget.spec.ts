import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { businessRuleTitle } from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleRepositoryFake,
  businessRuleMother,
} from '@marketplace/entities/business-rule/testing';
import {
  EarningRulesSeed,
  provideEarningRulesFakes,
} from '@marketplace/rewards/earning-rules/testing';
import { TopActionWidget } from '../top-action-widget/top-action-widget';

const businessRule = businessRuleMother.build({ id: 'demo:1', status: 'live' });

describe(TopActionWidget, () => {
  it('leads to all about it', async () => {
    mountTopAction();

    const link = await screen.findByRole('link', { name: 'Open the rule' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/rewards/earning-rules/earning-rule/demo:1');
  });

  it('disappears when there is nothing to show', async () => {
    mountTopAction({
      seed: { businessRules: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No earning rules yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTopAction({ seed: { businessRules: [] } });

    const words = await screen.findByText('No earning rules yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTopAction({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountTopAction();

    expect(
      (await screen.findAllByText(businessRuleTitle(businessRule))).length,
    ).toBeGreaterThan(0);
  });

  function mountTopAction({
    seed = { businessRules: [businessRule] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: EarningRulesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideEarningRulesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BusinessRuleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TopActionWidget);
    return repository;
  }
});
