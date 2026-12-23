import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  TaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import {
  TodaySeed,
  provideTodayFakes,
} from '@marketplace/warehouse/today/testing';
import { WarehouseLoadWidget } from '../warehouse-load-widget/warehouse-load-widget';

const tasksInTest = (
  ['open', 'open', 'open', 'doing', 'doing', 'waiting'] as const
).map((status, index) => taskMother.build({ id: `demo:${index + 1}`, status }));

describe(WarehouseLoadWidget, () => {
  it('starts with the largest', async () => {
    mountWarehouseLoad();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Waiting to be started');
  });

  it('disappears when there is nothing to show', async () => {
    mountWarehouseLoad({ seed: { tasks: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('There is nothing to do right now');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountWarehouseLoad({ seed: { tasks: [] } });

    const words = await screen.findByText('There is nothing to do right now');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountWarehouseLoad({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountWarehouseLoad({
    seed = { tasks: tasksInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TodaySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTodayFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(TaskRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(WarehouseLoadWidget);
    return repository;
  }
});
