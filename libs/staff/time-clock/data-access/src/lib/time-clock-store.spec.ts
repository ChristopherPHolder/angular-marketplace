import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideShiftRepositoryFake } from '@marketplace/entities/shift/testing';
import {
  TimeEntryRepositoryFake,
  provideTimeEntryRepositoryFake,
  timeEntryMother,
} from '@marketplace/entities/time-entry/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { TimeClockStore } from './time-clock-store';

describe(TimeClockStore, () => {
  it('lists again after something was removed', async () => {
    const { store, timeEntryFake } = createStore();
    timeEntryFake.setTimeEntries(timeEntryMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(timeEntryMother.build({ status: 'recorded' })),
    ).toContainEqual({ value: 'approved', label: 'Approve' });
    expect(store.steps(timeEntryMother.build({ status: 'running' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, timeEntryFake } = createStore();
    const timeEntry = timeEntryMother.build({ status: 'recorded' });
    timeEntryFake.setTimeEntries([timeEntry]);

    await expect(store.move(timeEntry, 'approved')).resolves.toMatchObject({
      status: 'approved',
    });

    expect(timeEntryFake.getTimeEntries()).toMatchObject([
      { status: 'approved' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('correct-my-hours', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'staff/time-clock/correct-my-hours',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideTimeEntryRepositoryFake(),
        provideShiftRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(TimeClockStore),
      api: TestBed.inject(ApiClientFake),
      timeEntryFake: TestBed.inject(TimeEntryRepositoryFake),
    };
  }
});
