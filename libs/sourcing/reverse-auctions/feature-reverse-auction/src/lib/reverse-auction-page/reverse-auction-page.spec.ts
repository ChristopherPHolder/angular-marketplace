import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import {
  AuctionSaleStatus,
  auctionSaleTitle,
} from '@marketplace/entities/auction-sale/model';
import {
  AuctionSaleRepositoryFake,
  auctionSaleMother,
} from '@marketplace/entities/auction-sale/testing';
import { provideReverseAuctionsFakes } from '@marketplace/sourcing/reverse-auctions/testing';
import { ReverseAuctionPage } from '../reverse-auction-page/reverse-auction-page';

describe(ReverseAuctionPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(auctionSaleTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(auctionSaleTitle(ONE));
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
      (await screen.findAllByText(auctionSaleTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'planned' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Open again' }),
    );

    await expect
      .poll(() => fake.getAuctionSales())
      .toMatchObject([{ status: 'open' }]);
  });

  it('says what happened when', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'What happened when' }),
    ).toBeInstanceOf(HTMLElement);
    expect((await screen.findAllByText('Starts')).length).toBeGreaterThan(0);
  });

  const ONE = auctionSaleMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: AuctionSaleStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideReverseAuctionsFakes({ auctionSales: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(AuctionSaleRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ReverseAuctionPage);
    return fake;
  }
});
