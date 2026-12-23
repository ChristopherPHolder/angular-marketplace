import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { Rule } from '@marketplace/design-system/rule-builder';
import { businessRuleTitle } from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleRepositoryFake,
  businessRuleMother,
} from '@marketplace/entities/business-rule/testing';
import {
  RuleReleasesSeed,
  provideRuleReleasesFakes,
} from '@marketplace/rules-engine/rule-releases/testing';
import { ReleaseOutcomesPage } from '../release-outcomes-page/release-outcomes-page';

describe(ReleaseOutcomesPage, () => {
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
      (await screen.findByRole('link', { name: /Rule releases/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/rules-engine/rule-releases');
  });

  function openPage(seed: RuleReleasesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideRuleReleasesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(BusinessRuleRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ReleaseOutcomesPage);
    return fake;
  }
});
