import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { projectTitle } from '@marketplace/entities/project/model';
import {
  projectMother,
  provideProjectRepositoryFake,
  ProjectRepositoryFake,
} from '@marketplace/entities/project/testing';
import { ProjectsPage } from './projects-page';

describe(ProjectsPage, () => {
  it('shows what there is', async () => {
    const one = projectMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideProjectRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(ProjectRepositoryFake).setProjects([one]);
    TestBed.createComponent(ProjectsPage);

    expect(
      (await screen.findAllByText(projectTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
