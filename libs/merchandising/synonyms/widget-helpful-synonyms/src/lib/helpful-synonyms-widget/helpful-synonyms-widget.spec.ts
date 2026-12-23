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
  SynonymsSeed,
  provideSynonymsFakes,
} from '@marketplace/merchandising/synonyms/testing';
import { HelpfulSynonymsWidget } from '../helpful-synonyms-widget/helpful-synonyms-widget';

const businessRulesInTest = [
  businessRuleMother.build({
    id: 'demo:1',
    name: 'sofa = couch',
    matches: 214,
  }),
  businessRuleMother.build({
    id: 'demo:2',
    name: 'tv = television',
    matches: 156,
  }),
  businessRuleMother.build({
    id: 'demo:3',
    name: 'pram = stroller',
    matches: 63,
  }),
];

describe(HelpfulSynonymsWidget, () => {
  it('starts with the largest', async () => {
    mountHelpfulSynonyms();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('sofa = couch');
  });

  it('disappears when there is nothing to show', async () => {
    mountHelpfulSynonyms({
      seed: { businessRules: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No synonyms match yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountHelpfulSynonyms({ seed: { businessRules: [] } });

    const words = await screen.findByText('No synonyms match yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountHelpfulSynonyms({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountHelpfulSynonyms({
    seed = { businessRules: businessRulesInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SynonymsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSynonymsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BusinessRuleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(HelpfulSynonymsWidget);
    return repository;
  }
});
