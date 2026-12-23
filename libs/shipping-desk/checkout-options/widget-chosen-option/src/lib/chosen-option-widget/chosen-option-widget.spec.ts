import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BusinessRuleRepositoryFake,
  businessRuleMother,
} from '@marketplace/entities/business-rule/testing';
import {
  CheckoutOptionsSeed,
  provideCheckoutOptionsFakes,
} from '@marketplace/shipping-desk/checkout-options/testing';
import { ChosenOptionWidget } from '../chosen-option-widget/chosen-option-widget';

const businessRulesInTest = [
  businessRuleMother.build({ id: 'demo:1', name: 'Standard', matches: 740 }),
  businessRuleMother.build({ id: 'demo:2', name: 'Express', matches: 210 }),
  businessRuleMother.build({
    id: 'demo:3',
    name: 'Pickup point',
    matches: 130,
  }),
];

describe(ChosenOptionWidget, () => {
  it('starts with the largest', async () => {
    mountChosenOption();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Standard');
  });

  it('disappears when there is nothing to show', async () => {
    mountChosenOption({
      seed: { businessRules: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No options offered');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountChosenOption({ seed: { businessRules: [] } });

    const words = await screen.findByText('No options offered');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountChosenOption({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountChosenOption({
    seed = { businessRules: businessRulesInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CheckoutOptionsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCheckoutOptionsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BusinessRuleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ChosenOptionWidget);
    return repository;
  }
});
