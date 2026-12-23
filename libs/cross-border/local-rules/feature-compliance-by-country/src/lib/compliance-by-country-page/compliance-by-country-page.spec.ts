import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import {
  LocalRulesSeed,
  provideLocalRulesFakes,
} from '@marketplace/cross-border/local-rules/testing';
import { marketTitle } from '@marketplace/entities/market/model';
import {
  MarketRepositoryFake,
  marketMother,
} from '@marketplace/entities/market/testing';
import { ComplianceByCountryPage } from '../compliance-by-country-page/compliance-by-country-page';

describe(ComplianceByCountryPage, () => {
  it('shows the newest', async () => {
    openPage({ markets: [marketMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          marketTitle(marketMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ markets: [] });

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
      (await screen.findAllByText(marketTitle(marketMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Local selling rules/ })
      ).getAttribute('href'),
    ).toBe('/wheels/cross-border/local-rules');
  });

  function openPage(seed: LocalRulesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideLocalRulesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(MarketRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ComplianceByCountryPage);
    return fake;
  }
});
