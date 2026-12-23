import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideRepricingFakes } from '@marketplace/selling/repricing/testing';
import { PricingRule, newRule } from '@marketplace/selling/repricing/util';
import { PricingRulesPage } from './pricing-rules-page';

const AREA = 'markets/wheels/areas/selling';
const lamp = listingMother.build({
  id: 'demo:1',
  title: 'Harbour lamp',
  status: 'live',
  saleMode: 'fixed-price',
  bids: 0,
  categoryId: 'demo:lamps',
  categoryName: 'Lamps',
  price: { amount: 100, currency: 'EUR' },
  previousPrice: undefined,
});
const follow: PricingRule = { ...newRule('r1'), name: 'Follow' };
const older: PricingRule = { ...newRule('r2'), name: 'Clear out' };

describe(PricingRulesPage, () => {
  it('shows what a rule does before anybody saves it', async () => {
    openPage([]);
    await press('Add a rule');

    expect(
      await screen.findByRole('row', { name: /Harbour lamp.*€100 €90/ }),
    ).toBeInstanceOf(HTMLElement);

    await userEvent.click(
      screen.getByRole('radio', { name: /Cost a bit less/ }),
    );
    expect(
      await screen.findByRole('row', { name: /Harbour lamp.*€100 €86/ }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('saves a rule once it has a name', async () => {
    const { sent } = openPage([]);
    await press('Add a rule');
    await press('Save');
    expect(await screen.findByText(/Give it a name/)).toBeInstanceOf(
      HTMLElement,
    );

    await userEvent.type(
      screen.getByRole('textbox', { name: 'Name' }),
      'Lamps',
    );
    await press('Save');

    await expect.poll(sent).toMatchObject([{ name: 'Lamps', goal: 'match' }]);
  });

  it('switches one off without opening it', async () => {
    const { sent } = openPage([follow]);

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Follow is on' }),
    );

    await expect.poll(sent).toMatchObject([{ id: 'r1', active: false }]);
  });

  it('lets another one count first', async () => {
    const { sent } = openPage([follow, older]);

    await press('Move Clear out up');

    await expect.poll(sent).toMatchObject([{ id: 'r2' }, { id: 'r1' }]);
  });

  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  function openPage(rules: readonly PricingRule[]) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideRepricingFakes({ listings: [lamp] }),
        provideApiClientFake(),
      ],
    });
    const api = TestBed.inject(ApiClientFake)
      .onGet(`${AREA}/pricing-rules`, rules)
      .onGet(`${AREA}/market-prices`, {
        'demo:lamps': { low: 80, middle: 90, high: 100, count: 8 },
      })
      .onPut(`${AREA}/pricing-rules`, ({ body }) => body);
    TestBed.createComponent(PricingRulesPage);
    return { sent: () => api.writes.at(-1)?.body };
  }
});
