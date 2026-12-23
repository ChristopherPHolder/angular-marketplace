import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { FollowUpsStore } from '@marketplace/customers/follow-ups/data-access';
import { TaskRepository } from '@marketplace/entities/task/data-access';
import {
  TaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import { provideFollowUpsFakes } from './provide-follow-ups-fakes';

describe(provideFollowUpsFakes, () => {
  it('starts with a few tasks', async () => {
    TestBed.configureTestingModule({
      providers: [provideFollowUpsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(FollowUpsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideFollowUpsFakes({ tasks: [taskMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(TaskRepositoryFake).getTasks()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideFollowUpsFakes()] });
    TestBed.inject(TaskRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(TaskRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
