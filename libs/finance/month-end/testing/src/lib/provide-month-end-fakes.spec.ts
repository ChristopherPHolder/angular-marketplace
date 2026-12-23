import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { TaskRepository } from '@marketplace/entities/task/data-access';
import {
  TaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import { MonthEndStore } from '@marketplace/finance/month-end/data-access';
import { provideMonthEndFakes } from './provide-month-end-fakes';

describe(provideMonthEndFakes, () => {
  it('starts with a few tasks', async () => {
    TestBed.configureTestingModule({
      providers: [provideMonthEndFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(MonthEndStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideMonthEndFakes({ tasks: [taskMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(TaskRepositoryFake).getTasks()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideMonthEndFakes()] });
    TestBed.inject(TaskRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(TaskRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
