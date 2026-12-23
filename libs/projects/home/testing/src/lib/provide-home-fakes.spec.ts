import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ProjectRepository } from '@marketplace/entities/project/data-access';
import {
  ProjectRepositoryFake,
  projectMother,
} from '@marketplace/entities/project/testing';
import { HomeStore } from '@marketplace/projects/home/data-access';
import { provideHomeFakes } from './provide-home-fakes';

describe(provideHomeFakes, () => {
  it('starts with a few projects', async () => {
    TestBed.configureTestingModule({
      providers: [provideHomeFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(HomeStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideHomeFakes({ projects: [projectMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(ProjectRepositoryFake).getProjects()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideHomeFakes()] });
    TestBed.inject(ProjectRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ProjectRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
