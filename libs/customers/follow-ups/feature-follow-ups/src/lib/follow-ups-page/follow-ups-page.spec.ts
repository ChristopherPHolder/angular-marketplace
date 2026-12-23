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
import {
  FollowUpsSeed,
  provideFollowUpsFakes,
} from '@marketplace/customers/follow-ups/testing';
import { taskTitle } from '@marketplace/entities/task/model';
import {
  TaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import { FollowUpsPage } from '../follow-ups-page/follow-ups-page';

describe(FollowUpsPage, () => {
  it('shows what there is', async () => {
    const tasks = taskMother.list(3, { kind: 'follow-up' });
    await openPage({ tasks });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Follow-ups' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(taskTitle(tasks[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      tasks: [
        taskMother.build({ id: 'demo:1', title: 'Lantern', kind: 'follow-up' }),
        taskMother.build({ id: 'demo:2', title: 'Compass', kind: 'follow-up' }),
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
      { tasks: taskMother.list(2, { kind: 'follow-up' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const tasks = taskMother.list(1, { kind: 'follow-up' });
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
      tasks: taskMother.list(2, { kind: 'follow-up', status: 'open' }),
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
    const [first, second] = taskMother.list(2, { kind: 'follow-up' });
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

  async function openPage(seed: FollowUpsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideFollowUpsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: FollowUpsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(TaskRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
