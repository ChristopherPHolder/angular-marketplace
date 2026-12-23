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
  DataSourcesSeed,
  provideDataSourcesFakes,
} from '@marketplace/reporting/data-sources/testing';
import { OutOfDateWidget } from '../out-of-date-widget/out-of-date-widget';

describe(OutOfDateWidget, () => {
  it('shows no more than the market wants', async () => {
    mountOutOfDate({ options: { count: 2 } });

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
    mountOutOfDate({ label: 'In a tab' });

    await screen.findAllByText(sourceConnectionMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'Out of date' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountOutOfDate({
      seed: { sourceConnections: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every source is current');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOutOfDate({ seed: { sourceConnections: [] } });

    const words = await screen.findByText('Every source is current');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOutOfDate({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOutOfDate();

    expect(
      (await screen.findAllByText(sourceConnectionMother.list(1)[0].name))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountOutOfDate({
    seed = {
      sourceConnections: sourceConnectionMother.list(4, {
        status: 'connected',
        lastRunAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DataSourcesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDataSourcesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SourceConnectionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OutOfDateWidget);
    return repository;
  }
});
