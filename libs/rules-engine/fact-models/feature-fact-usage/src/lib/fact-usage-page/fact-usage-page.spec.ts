import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { businessRuleTitle } from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleRepositoryFake,
  businessRuleMother,
} from '@marketplace/entities/business-rule/testing';
import {
  FactModelsSeed,
  provideFactModelsFakes,
} from '@marketplace/rules-engine/fact-models/testing';
import { FactUsagePage } from '../fact-usage-page/fact-usage-page';

describe(FactUsagePage, () => {
  it('shows the newest', async () => {
    openPage({ businessRules: [businessRuleMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          businessRuleTitle(businessRuleMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ businessRules: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (
        await screen.findAllByText(
          businessRuleTitle(businessRuleMother.list(5)[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Fact types/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/rules-engine/fact-models');
  });

  function openPage(seed: FactModelsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideFactModelsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(BusinessRuleRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(FactUsagePage);
    return fake;
  }
});
