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
import { RowCountsWidget } from '../row-counts-widget/row-counts-widget';

describe(RowCountsWidget, () => {
  it('names the groups and what they come to', async () => {
    mountRowCounts();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountRowCounts({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountRowCounts({
      seed: { sourceConnections: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No source is connected');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRowCounts({ seed: { sourceConnections: [] } });

    const words = await screen.findByText('No source is connected');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRowCounts({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountRowCounts({
    seed = { sourceConnections: sourceConnectionMother.list(4) },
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
    TestBed.createComponent(RowCountsWidget);
    return repository;
  }
});
