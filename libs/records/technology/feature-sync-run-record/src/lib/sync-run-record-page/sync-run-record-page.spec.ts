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
import { syncRunTitle } from '@marketplace/entities/sync-run/model';
import {
  syncRunMother,
  provideSyncRunRepositoryFake,
  SyncRunRepositoryFake,
} from '@marketplace/entities/sync-run/testing';
import { SyncRunRecordPage } from './sync-run-record-page';

describe(SyncRunRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = syncRunMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideSyncRunRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(SyncRunRepositoryFake).setSyncRuns([one]);
    TestBed.createComponent(SyncRunRecordPage);

    expect(
      (await screen.findAllByText(syncRunTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
