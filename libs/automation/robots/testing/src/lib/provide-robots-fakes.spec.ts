import { TestBed } from '@angular/core/testing';
import { RobotsStore } from '@marketplace/automation/robots/data-access';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { WorkflowRepository } from '@marketplace/entities/workflow/data-access';
import {
  WorkflowRepositoryFake,
  workflowMother,
} from '@marketplace/entities/workflow/testing';
import { provideRobotsFakes } from './provide-robots-fakes';

describe(provideRobotsFakes, () => {
  it('starts with a few workflows', async () => {
    TestBed.configureTestingModule({
      providers: [provideRobotsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(RobotsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideRobotsFakes({
          workflows: [workflowMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(WorkflowRepositoryFake).getWorkflows()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideRobotsFakes()] });
    TestBed.inject(WorkflowRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(WorkflowRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
