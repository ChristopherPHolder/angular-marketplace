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
import { BidderStatus, bidderTitle } from '@marketplace/entities/bidder/model';
import {
  BidderRepositoryFake,
  bidderMother,
} from '@marketplace/entities/bidder/testing';
import { provideBiddersFakes } from '@marketplace/saleroom/bidders/testing';
import { BidderPage } from '../bidder-page/bidder-page';

describe(BidderPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(bidderTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(bidderTitle(ONE));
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
      (await screen.findAllByText(bidderTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'registered' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Approve' }),
    );

    await expect
      .poll(() => fake.getBidders())
      .toMatchObject([{ status: 'approved' }]);
  });

  const ONE = bidderMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: BidderStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideBiddersFakes({ bidders: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(BidderRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(BidderPage);
    return fake;
  }
});
