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
  LabelsBadgesSeed,
  provideLabelsBadgesFakes,
} from '@marketplace/merchandising/labels-badges/testing';
import { OverBadgedWidget } from '../over-badged-widget/over-badged-widget';

const businessRulesInTest = [
  businessRuleMother.build({ id: 'demo:1', name: 'New in', matches: 320 }),
  businessRuleMother.build({ id: 'demo:2', name: 'Bestseller', matches: 185 }),
  businessRuleMother.build({ id: 'demo:3', name: 'Local', matches: 92 }),
];

describe(OverBadgedWidget, () => {
  it('starts with the largest', async () => {
    mountOverBadged();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('New in');
  });

  it('disappears when there is nothing to show', async () => {
    mountOverBadged({
      seed: { businessRules: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No badge is used');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOverBadged({ seed: { businessRules: [] } });

    const words = await screen.findByText('No badge is used');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOverBadged({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountOverBadged({
    seed = { businessRules: businessRulesInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: LabelsBadgesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideLabelsBadgesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BusinessRuleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OverBadgedWidget);
    return repository;
  }
});
