import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import {
  ApplicationsReviewSeed,
  provideApplicationsReviewFakes,
} from '@marketplace/seller-relations/applications-review/testing';
import { ApprovalRateWidget } from '../approval-rate-widget/approval-rate-widget';

describe(ApprovalRateWidget, () => {
  it('adds up what counts', async () => {
    mountApprovalRate();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountApprovalRate({
      seed: { sellers: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nobody has applied');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountApprovalRate({ seed: { sellers: [] } });

    const words = await screen.findByText('Nobody has applied');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountApprovalRate({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountApprovalRate({
    seed = { sellers: sellerMother.list(4, { status: 'active' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ApplicationsReviewSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideApplicationsReviewFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SellerRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ApprovalRateWidget);
    return repository;
  }
});
