import { TestBed } from '@angular/core/testing';
import { TodayStore } from '@marketplace/compliance/today/data-access';
import { TaskRepository } from '@marketplace/entities/task/data-access';
import {
  TaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import { provideTodayFakes } from './provide-today-fakes';

describe(provideTodayFakes, () => {
  it('starts with a few tasks', async () => {
    TestBed.configureTestingModule({ providers: [provideTodayFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(TodayStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideTodayFakes({ tasks: [taskMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(TaskRepositoryFake).getTasks()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideTodayFakes()] });
    TestBed.inject(TaskRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(TaskRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
