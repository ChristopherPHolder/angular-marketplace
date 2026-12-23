import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SourceConnectionRepositoryFake,
  sourceConnectionMother,
} from '@marketplace/entities/source-connection/testing';
import {
  PunchoutSeed,
  providePunchoutFakes,
} from '@marketplace/procurement/punchout/testing';
import { FailedTransfersWidget } from '../failed-transfers-widget/failed-transfers-widget';

describe(FailedTransfersWidget, () => {
  it('shows no more than the market wants', async () => {
    mountFailedTransfers({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(sourceConnectionMother.list(4).map((one) => one.name)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountFailedTransfers({ label: 'In a tab' });

    await screen.findAllByText(sourceConnectionMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Failed transfers' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountFailedTransfers({
      seed: { sourceConnections: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every connection works');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountFailedTransfers({ seed: { sourceConnections: [] } });

    const words = await screen.findByText('Every connection works');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountFailedTransfers({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountFailedTransfers();

    expect(
      (await screen.findAllByText(sourceConnectionMother.list(1)[0].name))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountFailedTransfers({
    seed = {
      sourceConnections: sourceConnectionMother.list(4, {
        status: 'failing',
        lastRunAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PunchoutSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePunchoutFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SourceConnectionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(FailedTransfersWidget);
    return repository;
  }
});
