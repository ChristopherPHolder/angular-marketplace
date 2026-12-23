import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { syncRunTitle } from '@marketplace/entities/sync-run/model';
import {
  syncRunMother,
  provideSyncRunRepositoryFake,
  SyncRunRepositoryFake,
} from '@marketplace/entities/sync-run/testing';
import { SyncRunsPage } from './sync-runs-page';

describe(SyncRunsPage, () => {
  it('shows what there is', async () => {
    const one = syncRunMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideSyncRunRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(SyncRunRepositoryFake).setSyncRuns([one]);
    TestBed.createComponent(SyncRunsPage);

    expect(
      (await screen.findAllByText(syncRunTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
