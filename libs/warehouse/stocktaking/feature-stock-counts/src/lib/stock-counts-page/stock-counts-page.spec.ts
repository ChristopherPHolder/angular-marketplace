import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { taskTitle } from '@marketplace/entities/task/model';
import {
  TaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import {
  StocktakingSeed,
  provideStocktakingFakes,
} from '@marketplace/warehouse/stocktaking/testing';
import { StockCountsPage } from '../stock-counts-page/stock-counts-page';

describe(StockCountsPage, () => {
  it('shows what there is', async () => {
    const tasks = taskMother.list(3, { kind: 'check' });
    await openPage({ tasks });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Stock counts' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(taskTitle(tasks[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      tasks: [
        taskMother.build({ id: 'demo:1', title: 'Lantern', kind: 'check' }),
        taskMother.build({ id: 'demo:2', title: 'Compass', kind: 'check' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { tasks: taskMother.list(2, { kind: 'check' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const tasks = taskMother.list(1, { kind: 'check' });
    await openPage({ tasks }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(TaskRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(taskTitle(tasks[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      tasks: taskMother.list(2, { kind: 'check', status: 'open' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start on it (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(TaskRepositoryFake)
          .getTasks()
          .map(({ status }) => status),
      )
      .toEqual(['doing', 'doing']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = taskMother.list(2, { kind: 'check' });
    await openPage(
      {
        tasks: [
          { ...first, status: 'open' },
          { ...second, status: 'doing' },
        ],
      },
      '?status=doing',
    );

    expect(
      (await screen.findAllByText(taskTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(taskTitle(first))).toEqual([]);
  });

  async function openPage(seed: StocktakingSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideStocktakingFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: StockCountsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(TaskRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
