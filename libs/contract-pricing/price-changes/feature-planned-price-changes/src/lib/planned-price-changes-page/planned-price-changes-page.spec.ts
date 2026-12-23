import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  PriceChangesSeed,
  providePriceChangesFakes,
} from '@marketplace/contract-pricing/price-changes/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { taskTitle } from '@marketplace/entities/task/model';
import {
  TaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import { PlannedPriceChangesPage } from '../planned-price-changes-page/planned-price-changes-page';

describe(PlannedPriceChangesPage, () => {
  it('shows what there is', async () => {
    const tasks = taskMother.list(3, {});
    await openPage({ tasks });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Planned price changes',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(taskTitle(tasks[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      tasks: [
        taskMother.build({ id: 'demo:1', title: 'Lantern' }),
        taskMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ tasks: taskMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const tasks = taskMother.list(1, {});
    await openPage({ tasks }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(TaskRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(taskTitle(tasks[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = taskMother.list(2);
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

  async function openPage(
    seed: PriceChangesSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        providePriceChangesFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: PlannedPriceChangesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(TaskRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
