import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { Project, projectTitle } from '@marketplace/entities/project/model';
import {
  ProjectRepositoryFake,
  projectMother,
} from '@marketplace/entities/project/testing';
import {
  TemplatesSeed,
  provideTemplatesFakes,
} from '@marketplace/projects/templates/testing';
import { TemplateResultsPage } from '../template-results-page/template-results-page';

describe(TemplateResultsPage, () => {
  it('shows the newest', async () => {
    openPage({ projects: [projectMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          projectTitle(projectMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ projects: projectMother.list(3, { status: 'planned' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Planned')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ projects: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(projectTitle(projectMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Project templates/ })
      ).getAttribute('href'),
    ).toBe('/wheels/projects/templates');
  });

  function openPage(seed: TemplatesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideTemplatesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ProjectRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(TemplateResultsPage);
    return fake;
  }
});
