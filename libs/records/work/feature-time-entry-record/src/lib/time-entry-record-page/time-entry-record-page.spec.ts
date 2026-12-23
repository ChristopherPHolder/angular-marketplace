import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { timeEntryTitle } from '@marketplace/entities/time-entry/model';
import {
  timeEntryMother,
  provideTimeEntryRepositoryFake,
  TimeEntryRepositoryFake,
} from '@marketplace/entities/time-entry/testing';
import { TimeEntryRecordPage } from './time-entry-record-page';

describe(TimeEntryRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = timeEntryMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideTimeEntryRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(TimeEntryRepositoryFake).setTimeEntries([one]);
    TestBed.createComponent(TimeEntryRecordPage);

    expect(
      (await screen.findAllByText(timeEntryTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
