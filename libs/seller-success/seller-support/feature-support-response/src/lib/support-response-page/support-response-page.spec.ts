import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { sellerTitle } from '@marketplace/entities/seller/model';
import {
  SellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import {
  SellerSupportSeed,
  provideSellerSupportFakes,
} from '@marketplace/seller-success/seller-support/testing';
import { SupportResponsePage } from '../support-response-page/support-response-page';

describe(SupportResponsePage, () => {
  it('shows the newest', async () => {
    openPage({ sellers: [sellerMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          sellerTitle(sellerMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ sellers: [] });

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
      (await screen.findAllByText(sellerTitle(sellerMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /My support cases/ })
      ).getAttribute('href'),
    ).toBe('/wheels/seller-success/seller-support');
  });

  function openPage(seed: SellerSupportSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideSellerSupportFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(SellerRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(SupportResponsePage);
    return fake;
  }
});
