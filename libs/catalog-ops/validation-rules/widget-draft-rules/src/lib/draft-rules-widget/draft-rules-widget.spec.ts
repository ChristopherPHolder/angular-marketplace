import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ValidationRulesSeed,
  provideValidationRulesFakes,
} from '@marketplace/catalog-ops/validation-rules/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BusinessRuleRepositoryFake,
  businessRuleMother,
} from '@marketplace/entities/business-rule/testing';
import { DraftRulesWidget } from '../draft-rules-widget/draft-rules-widget';

describe(DraftRulesWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountDraftRules({
      seed: { businessRules: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No draft');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDraftRules({ seed: { businessRules: [] } });

    const words = await screen.findByText('No draft');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDraftRules({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountDraftRules();

    expect(
      (await screen.findAllByText(businessRuleMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountDraftRules({
    seed = { businessRules: businessRuleMother.list(4, { status: 'draft' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ValidationRulesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideValidationRulesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BusinessRuleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DraftRulesWidget);
    return repository;
  }
});
