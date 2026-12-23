import { TestBed } from '@angular/core/testing';
import { TaskRepository } from '@marketplace/entities/task/data-access';
import {
  TaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import { provideInspectionFakes } from './provide-inspection-fakes';

describe(provideInspectionFakes, () => {
  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideInspectionFakes({ tasks: [taskMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(TaskRepositoryFake).getTasks()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideInspectionFakes()] });
    TestBed.inject(TaskRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(TaskRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
