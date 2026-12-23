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
  LowImpactDeliverySeed,
  provideLowImpactDeliveryFakes,
} from '@marketplace/sustainability/low-impact-delivery/testing';
import { GreenOptionUptakePage } from '../green-option-uptake-page/green-option-uptake-page';

describe(GreenOptionUptakePage, () => {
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
        await screen.findByRole('link', { name: /Green delivery options/ })
      ).getAttribute('href'),
    ).toBe('/wheels/sustainability/low-impact-delivery');
  });

  function openPage(seed: LowImpactDeliverySeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideLowImpactDeliveryFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(BusinessRuleRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(GreenOptionUptakePage);
    return fake;
  }
});
