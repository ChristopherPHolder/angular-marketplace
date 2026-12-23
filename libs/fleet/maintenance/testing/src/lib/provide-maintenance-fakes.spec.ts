import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { TaskRepository } from '@marketplace/entities/task/data-access';
import {
  TaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import { MaintenanceStore } from '@marketplace/fleet/maintenance/data-access';
import { provideMaintenanceFakes } from './provide-maintenance-fakes';

describe(provideMaintenanceFakes, () => {
  it('starts with a few tasks', async () => {
    TestBed.configureTestingModule({
      providers: [provideMaintenanceFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(MaintenanceStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideMaintenanceFakes({
          tasks: [taskMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(TaskRepositoryFake).getTasks()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideMaintenanceFakes()] });
    TestBed.inject(TaskRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(TaskRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
