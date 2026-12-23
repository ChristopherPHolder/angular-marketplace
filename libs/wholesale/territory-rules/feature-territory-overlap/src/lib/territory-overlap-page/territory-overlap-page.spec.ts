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
  TerritoryRulesSeed,
  provideTerritoryRulesFakes,
} from '@marketplace/wholesale/territory-rules/testing';
import { TerritoryOverlapPage } from '../territory-overlap-page/territory-overlap-page';

describe(TerritoryOverlapPage, () => {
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

  it('counts what is in each state', async () => {
    openPage({
      businessRules: businessRuleMother.list(3, { status: 'draft' }),
    });

    await expect
      .poll(() =>
        screen
          .getAllByText('Draft')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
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
      (
        await screen.findByRole('link', { name: /Dealer territories/ })
      ).getAttribute('href'),
    ).toBe('/wheels/wholesale/territory-rules');
  });

  function openPage(seed: TerritoryRulesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideTerritoryRulesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(BusinessRuleRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(TerritoryOverlapPage);
    return fake;
  }
});
