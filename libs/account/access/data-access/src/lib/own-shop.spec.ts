import { TestBed } from '@angular/core/testing';
import {
  CompaniesFake,
  provideAuthenticationFake,
} from '@marketplace/core/authentication/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ShopRules } from '@marketplace/core/configuration/util';
import { OwnShop } from './own-shop';

const own = { id: 'demo:1', name: 'Pier 9', role: 'Owner', isCurrent: false };

describe(OwnShop, () => {
  it('works for the only shop somebody has', async () => {
    const { shop, companies } = createOwnShop();
    companies.setCompanies([own]);

    await shop.enter();

    expect(companies.getCurrent()?.name).toBe('Pier 9');
  });

  it('leaves the choice to somebody who works for more than one', async () => {
    const { shop, companies } = createOwnShop();
    companies.setCompanies([own, { ...own, id: 'demo:2' }]);

    await shop.enter();

    expect(companies.getCurrent()).toBeUndefined();
  });

  it('comes with an account only where nobody looks at it first', async () => {
    const { shop, companies } = createOwnShop({ withAccount: true });
    companies.setCompanies([own]);

    await shop.enter();

    expect(shop.comesWithAccount()).toBe(false);
    expect(companies.getCurrent()).toBeUndefined();
  });

  function createOwnShop(
    shops: ShopRules = { review: false, withAccount: true },
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels', selling: { shops } }),
        provideAuthenticationFake(),
      ],
    });
    return {
      shop: TestBed.inject(OwnShop),
      companies: TestBed.inject(CompaniesFake),
    };
  }
});
