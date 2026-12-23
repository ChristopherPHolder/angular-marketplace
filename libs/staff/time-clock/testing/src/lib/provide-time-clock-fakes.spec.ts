import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { TimeEntryRepository } from '@marketplace/entities/time-entry/data-access';
import {
  TimeEntryRepositoryFake,
  timeEntryMother,
} from '@marketplace/entities/time-entry/testing';
import { TimeClockStore } from '@marketplace/staff/time-clock/data-access';
import { provideTimeClockFakes } from './provide-time-clock-fakes';

describe(provideTimeClockFakes, () => {
  it('starts with a few time entries', async () => {
    TestBed.configureTestingModule({
      providers: [provideTimeClockFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(TimeClockStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideTimeClockFakes({
          timeEntries: [timeEntryMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(TimeEntryRepositoryFake).getTimeEntries(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideTimeClockFakes()] });
    TestBed.inject(TimeEntryRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(TimeEntryRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
