import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  TaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import {
  InstallationJobsSeed,
  provideInstallationJobsFakes,
} from '@marketplace/field-service/installation-jobs/testing';
import { TodaySInstallsWidget } from '../today-s-installs-widget/today-s-installs-widget';

describe(TodaySInstallsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountTodaySInstalls({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(taskMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountTodaySInstalls({ label: 'In a tab' });

    await screen.findAllByText(taskMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Today’s installs' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountTodaySInstalls({
      seed: { tasks: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No installation today');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTodaySInstalls({ seed: { tasks: [] } });

    const words = await screen.findByText('No installation today');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTodaySInstalls({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountTodaySInstalls();

    expect(
      (await screen.findAllByText(taskMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountTodaySInstalls({
    seed = {
      tasks: taskMother.list(4, {
        status: 'open',
        dueAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: InstallationJobsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideInstallationJobsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(TaskRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TodaySInstallsWidget);
    return repository;
  }
});
