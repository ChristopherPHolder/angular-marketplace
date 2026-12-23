import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { timeEntryTitle } from '@marketplace/entities/time-entry/model';
import {
  timeEntryMother,
  provideTimeEntryRepositoryFake,
  TimeEntryRepositoryFake,
} from '@marketplace/entities/time-entry/testing';
import { TimeEntriesPage } from './time-entries-page';

describe(TimeEntriesPage, () => {
  it('shows what there is', async () => {
    const one = timeEntryMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideTimeEntryRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(TimeEntryRepositoryFake).setTimeEntries([one]);
    TestBed.createComponent(TimeEntriesPage);

    expect(
      (await screen.findAllByText(timeEntryTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
