import { TestBed } from '@angular/core/testing';
import { AuditsStore } from '@marketplace/compliance/audits/data-access';
import { TaskRepository } from '@marketplace/entities/task/data-access';
import {
  TaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import { provideAuditsFakes } from './provide-audits-fakes';

describe(provideAuditsFakes, () => {
  it('starts with a few tasks', async () => {
    TestBed.configureTestingModule({ providers: [provideAuditsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AuditsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAuditsFakes({ tasks: [taskMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(TaskRepositoryFake).getTasks()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideAuditsFakes()] });
    TestBed.inject(TaskRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(TaskRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
