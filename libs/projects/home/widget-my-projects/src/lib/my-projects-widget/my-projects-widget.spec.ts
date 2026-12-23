import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ProjectRepositoryFake,
  projectMother,
} from '@marketplace/entities/project/testing';
import { HomeSeed, provideHomeFakes } from '@marketplace/projects/home/testing';
import { MyProjectsWidget } from '../my-projects-widget/my-projects-widget';

describe(MyProjectsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountMyProjects({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(projectMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountMyProjects({ label: 'In a tab' });

    await screen.findAllByText(projectMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'My projects' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountMyProjects({ seed: { projects: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('You own no project');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMyProjects({ seed: { projects: [] } });

    const words = await screen.findByText('You own no project');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMyProjects({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountMyProjects();

    expect(
      (await screen.findAllByText(projectMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountMyProjects({
    seed = {
      projects: projectMother.list(4, {
        ownerId: 'demo:1',
        dueAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HomeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHomeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ProjectRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MyProjectsWidget);
    return repository;
  }
});
