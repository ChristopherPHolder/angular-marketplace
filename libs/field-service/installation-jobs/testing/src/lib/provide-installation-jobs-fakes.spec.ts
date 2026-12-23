import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { TaskRepository } from '@marketplace/entities/task/data-access';
import {
  TaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import { InstallationJobsStore } from '@marketplace/field-service/installation-jobs/data-access';
import { provideInstallationJobsFakes } from './provide-installation-jobs-fakes';

describe(provideInstallationJobsFakes, () => {
  it('starts with a few tasks', async () => {
    TestBed.configureTestingModule({
      providers: [provideInstallationJobsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(InstallationJobsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideInstallationJobsFakes({
          tasks: [taskMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(TaskRepositoryFake).getTasks()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideInstallationJobsFakes()],
    });
    TestBed.inject(TaskRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(TaskRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
