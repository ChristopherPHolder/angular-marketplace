import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RequisitionRepositoryFake,
  requisitionMother,
} from '@marketplace/entities/requisition/testing';
import {
  BuyerIntakeSeed,
  provideBuyerIntakeFakes,
} from '@marketplace/procurement/buyer-intake/testing';
import { StuckRequestsWidget } from '../stuck-requests-widget/stuck-requests-widget';

describe(StuckRequestsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountStuckRequests({ options: { count: 2 } });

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
    mountStuckRequests({ label: 'In a tab' });

    await screen.findAllByText(requisitionMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Stuck requests' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountStuckRequests({
      seed: { requisitions: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No request is stuck');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountStuckRequests({ seed: { requisitions: [] } });

    const words = await screen.findByText('No request is stuck');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountStuckRequests({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountStuckRequests();

    expect(
      (await screen.findAllByText(requisitionMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountStuckRequests({
    seed = {
      requisitions: requisitionMother.list(4, {
        status: 'waiting',
        createdAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BuyerIntakeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBuyerIntakeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RequisitionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(StuckRequestsWidget);
    return repository;
  }
});
