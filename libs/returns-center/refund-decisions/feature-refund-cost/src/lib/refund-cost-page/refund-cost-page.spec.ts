import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { claimTitle } from '@marketplace/entities/claim/model';
import {
  ClaimRepositoryFake,
  claimMother,
} from '@marketplace/entities/claim/testing';
import {
  RefundDecisionsSeed,
  provideRefundDecisionsFakes,
} from '@marketplace/returns-center/refund-decisions/testing';
import { RefundCostPage } from '../refund-cost-page/refund-cost-page';

describe(RefundCostPage, () => {
  it('shows the newest', async () => {
    openPage({ claims: [claimMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          claimTitle(claimMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ claims: [] });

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
      (await screen.findAllByText(claimTitle(claimMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Pending refunds/ })
      ).getAttribute('href'),
    ).toBe('/wheels/returns-center/refund-decisions');
  });

  function openPage(seed: RefundDecisionsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideRefundDecisionsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ClaimRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(RefundCostPage);
    return fake;
  }
});
