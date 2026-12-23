import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { caseTitle } from '@marketplace/entities/case/model';
import {
  CaseRepositoryFake,
  caseMother,
} from '@marketplace/entities/case/testing';
import {
  RoutingRulesSeed,
  provideRoutingRulesFakes,
} from '@marketplace/rules-engine/routing-rules/testing';
import { RoutingBalancePage } from '../routing-balance-page/routing-balance-page';

describe(RoutingBalancePage, () => {
  it('shows the newest', async () => {
    openPage({ cases: [caseMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          caseTitle(caseMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ cases: [] });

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
      (await screen.findAllByText(caseTitle(caseMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Routing rules/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/rules-engine/routing-rules');
  });

  function openPage(seed: RoutingRulesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideRoutingRulesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(CaseRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(RoutingBalancePage);
    return fake;
  }
});
