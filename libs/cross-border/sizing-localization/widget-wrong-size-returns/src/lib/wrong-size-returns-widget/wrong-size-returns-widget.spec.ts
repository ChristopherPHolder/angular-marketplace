import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SizingLocalizationSeed,
  provideSizingLocalizationFakes,
} from '@marketplace/cross-border/sizing-localization/testing';
import {
  BusinessRuleRepositoryFake,
  businessRuleMother,
} from '@marketplace/entities/business-rule/testing';
import { WrongSizeReturnsWidget } from '../wrong-size-returns-widget/wrong-size-returns-widget';

const businessRulesInTest = [
  businessRuleMother.build({ id: 'demo:1', name: 'Shoes US', matches: 87 }),
  businessRuleMother.build({ id: 'demo:2', name: 'Rings UK', matches: 34 }),
  businessRuleMother.build({ id: 'demo:3', name: 'Coats JP', matches: 19 }),
];

describe(WrongSizeReturnsWidget, () => {
  it('starts with the largest', async () => {
    mountWrongSizeReturns();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Shoes US');
  });

  it('disappears when there is nothing to show', async () => {
    mountWrongSizeReturns({
      seed: { businessRules: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No wrong sizes');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountWrongSizeReturns({ seed: { businessRules: [] } });

    const words = await screen.findByText('No wrong sizes');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountWrongSizeReturns({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountWrongSizeReturns({
    seed = { businessRules: businessRulesInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SizingLocalizationSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSizingLocalizationFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BusinessRuleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(WrongSizeReturnsWidget);
    return repository;
  }
});
