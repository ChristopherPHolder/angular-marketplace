import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { projectTitle } from '@marketplace/entities/project/model';
import {
  ProjectRepositoryFake,
  projectMother,
} from '@marketplace/entities/project/testing';
import { HomeSeed, provideHomeFakes } from '@marketplace/projects/home/testing';
import { ProjectPortfolioPage } from '../project-portfolio-page/project-portfolio-page';

describe(ProjectPortfolioPage, () => {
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
      (await screen.findByRole('link', { name: /Projects/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/projects/home');
  });

  function openPage(seed: HomeSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideHomeFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ProjectRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ProjectPortfolioPage);
    return fake;
  }
});
