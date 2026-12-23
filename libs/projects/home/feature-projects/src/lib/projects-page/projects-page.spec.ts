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
import { projectTitle } from '@marketplace/entities/project/model';
import {
  ProjectRepositoryFake,
  projectMother,
} from '@marketplace/entities/project/testing';
import { HomeSeed, provideHomeFakes } from '@marketplace/projects/home/testing';
import { ProjectsPage } from '../projects-page/projects-page';

describe(ProjectsPage, () => {
  it('shows what there is', async () => {
    const projects = projectMother.list(3, {});
    await openPage({ projects });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Projects' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(projectTitle(projects[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      projects: [
        projectMother.build({ id: 'demo:1', name: 'Lantern' }),
        projectMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ projects: projectMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const projects = projectMother.list(1, {});
    await openPage({ projects }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ProjectRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(projectTitle(projects[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ projects: projectMother.list(2, { status: 'planned' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(ProjectRepositoryFake)
          .getProjects()
          .map(({ status }) => status),
      )
      .toEqual(['running', 'running']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = projectMother.list(2);
    await openPage(
      {
        projects: [
          { ...first, status: 'planned' },
          { ...second, status: 'running' },
        ],
      },
      '?status=running',
    );

    expect(
      (await screen.findAllByText(projectTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(projectTitle(first))).toEqual([]);
  });

  async function openPage(seed: HomeSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideHomeFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: ProjectsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ProjectRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
