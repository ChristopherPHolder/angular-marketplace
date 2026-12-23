import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ProjectRepository } from '@marketplace/entities/project/data-access';
import {
  ProjectRepositoryFake,
  projectMother,
} from '@marketplace/entities/project/testing';
import { TemplatesStore } from '@marketplace/projects/templates/data-access';
import { provideTemplatesFakes } from './provide-templates-fakes';

describe(provideTemplatesFakes, () => {
  it('starts with a few projects', async () => {
    TestBed.configureTestingModule({
      providers: [provideTemplatesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(TemplatesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideTemplatesFakes({
          projects: [projectMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ProjectRepositoryFake).getProjects()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideTemplatesFakes()] });
    TestBed.inject(ProjectRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ProjectRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
