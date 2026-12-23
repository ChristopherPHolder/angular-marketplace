import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { storeTitle } from '@marketplace/entities/store/model';
import {
  StoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';
import {
  SourcingRulesSeed,
  provideSourcingRulesFakes,
} from '@marketplace/fulfilment/sourcing-rules/testing';
import { RuleOutcomesPage } from '../rule-outcomes-page/rule-outcomes-page';

describe(RuleOutcomesPage, () => {
  it('shows the newest', async () => {
    openPage({ stores: [storeMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          storeTitle(storeMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ stores: [] });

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
      (await screen.findAllByText(storeTitle(storeMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Sourcing rules/ })
      ).getAttribute('href'),
    ).toBe('/wheels/fulfilment/sourcing-rules');
  });

  function openPage(seed: SourcingRulesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideSourcingRulesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(StoreRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(RuleOutcomesPage);
    return fake;
  }
});
