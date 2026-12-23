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
import {
  TemplatesSeed,
  provideTemplatesFakes,
} from '@marketplace/projects/templates/testing';
import { ProjectTemplatesPage } from '../project-templates-page/project-templates-page';

describe(ProjectTemplatesPage, () => {
  it('shows what there is', async () => {
    const projects = projectMother.list(3, {});
    await openPage({ projects });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Project templates',
      }),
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

  it('removes what was chosen, after asking', async () => {
    await openPage({ projects: projectMother.list(2, {}) });

    await userEvent.click((await screen.findAllByRole('checkbox'))[1]);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Really remove them' }),
    );

    await expect
      .poll(() => TestBed.inject(ProjectRepositoryFake).getProjects().length)
      .toBe(1);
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

  async function openPage(seed: TemplatesSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideTemplatesFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: ProjectTemplatesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ProjectRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
