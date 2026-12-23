import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { TimeEntryRepository } from '@marketplace/entities/time-entry/data-access';
import {
  TimeEntryRepositoryFake,
  timeEntryMother,
} from '@marketplace/entities/time-entry/testing';
import { TimeOnProjectsStore } from '@marketplace/projects/time-on-projects/data-access';
import { provideTimeOnProjectsFakes } from './provide-time-on-projects-fakes';

describe(provideTimeOnProjectsFakes, () => {
  it('starts with a few time entries', async () => {
    TestBed.configureTestingModule({
      providers: [provideTimeOnProjectsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(TimeOnProjectsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideTimeOnProjectsFakes({
          timeEntries: [timeEntryMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(TimeEntryRepositoryFake).getTimeEntries(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideTimeOnProjectsFakes()],
    });
    TestBed.inject(TimeEntryRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(TimeEntryRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
