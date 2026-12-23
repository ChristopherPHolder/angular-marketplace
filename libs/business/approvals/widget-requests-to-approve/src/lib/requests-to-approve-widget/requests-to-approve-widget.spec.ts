import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApprovalsSeed,
  provideApprovalsFakes,
} from '@marketplace/business/approvals/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RequisitionRepositoryFake,
  requisitionMother,
} from '@marketplace/entities/requisition/testing';
import { RequestsToApproveWidget } from '../requests-to-approve-widget/requests-to-approve-widget';

describe(RequestsToApproveWidget, () => {
  it('shows no more than the market wants', async () => {
    mountRequestsToApprove({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(requisitionMother.list(4).map((one) => one.title)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountRequestsToApprove({ label: 'In a tab' });

    await screen.findAllByText(requisitionMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Waiting for your approval' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountRequestsToApprove({
      seed: { requisitions: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing waits for your approval');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRequestsToApprove({ seed: { requisitions: [] } });

    const words = await screen.findByText('Nothing waits for your approval');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRequestsToApprove({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountRequestsToApprove();

    expect(
      (await screen.findAllByText(requisitionMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountRequestsToApprove({
    seed = {
      requisitions: requisitionMother.list(4, {
        status: 'waiting',
        neededBy: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ApprovalsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideApprovalsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RequisitionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RequestsToApproveWidget);
    return repository;
  }
});
