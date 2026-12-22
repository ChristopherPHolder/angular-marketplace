import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import { sellerTitle } from '@marketplace/entities/seller/model';
import {
  SellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import { provideSellersFakes } from '@marketplace/listing/sellers/testing';
import { SellerProfilePage } from '../seller-profile-page/seller-profile-page';

describe(SellerProfilePage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(sellerTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(sellerTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(sellerTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('leaves the record of it to those who work with it', async () => {
    openPage();

    await screen.findAllByText(sellerTitle(ONE));
    expect(screen.queryByText('Reviews')).toBeNull();
  });

  it('offers only what this market can do', async () => {
    openPage({ unavailable: [] });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Write a message' }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'More' }));

    expect(TestBed.inject(ActionsFake).ran()).toEqual([
      { name: 'message.start', params: { sellerId: ONE.id } },
    ]);
  });

  const ONE = sellerMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    unavailable = [],
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly unavailable?: readonly string[];
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideSellersFakes({ sellers: [ONE] }),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    TestBed.inject(ActionsFake).setUnavailable(...unavailable);
    const fake = TestBed.inject(SellerRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(SellerProfilePage);
    return fake;
  }
});
