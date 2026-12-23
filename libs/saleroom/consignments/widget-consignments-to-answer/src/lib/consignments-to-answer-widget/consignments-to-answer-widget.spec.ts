import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ConsignmentRepositoryFake,
  consignmentMother,
} from '@marketplace/entities/consignment/testing';
import {
  ConsignmentsSeed,
  provideConsignmentsFakes,
} from '@marketplace/saleroom/consignments/testing';
import { ConsignmentsToAnswerWidget } from '../consignments-to-answer-widget/consignments-to-answer-widget';

describe(ConsignmentsToAnswerWidget, () => {
  it('shows no more than the market wants', async () => {
    mountConsignmentsToAnswer({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(consignmentMother.list(4).map((one) => one.title)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountConsignmentsToAnswer({ label: 'In a tab' });

    await screen.findAllByText(consignmentMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Consignments to answer' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountConsignmentsToAnswer({
      seed: { consignments: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nobody waits for an answer');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountConsignmentsToAnswer({ seed: { consignments: [] } });

    const words = await screen.findByText('Nobody waits for an answer');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountConsignmentsToAnswer({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountConsignmentsToAnswer();

    expect(
      (await screen.findAllByText(consignmentMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountConsignmentsToAnswer({
    seed = {
      consignments: consignmentMother.list(4, {
        status: 'offered',
        receivedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ConsignmentsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideConsignmentsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ConsignmentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ConsignmentsToAnswerWidget);
    return repository;
  }
});
