import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { projectTitle } from '@marketplace/entities/project/model';
import {
  projectMother,
  provideProjectRepositoryFake,
  ProjectRepositoryFake,
} from '@marketplace/entities/project/testing';
import { ProjectRecordPage } from './project-record-page';

describe(ProjectRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = projectMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideProjectRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(ProjectRepositoryFake).setProjects([one]);
    TestBed.createComponent(ProjectRecordPage);

    expect(
      (await screen.findAllByText(projectTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
