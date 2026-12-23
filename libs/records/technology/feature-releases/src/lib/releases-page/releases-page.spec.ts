import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { releaseTitle } from '@marketplace/entities/release/model';
import {
  releaseMother,
  provideReleaseRepositoryFake,
  ReleaseRepositoryFake,
} from '@marketplace/entities/release/testing';
import { ReleasesPage } from './releases-page';

describe(ReleasesPage, () => {
  it('shows what there is', async () => {
    const one = releaseMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideReleaseRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(ReleaseRepositoryFake).setReleases([one]);
    TestBed.createComponent(ReleasesPage);

    expect(
      (await screen.findAllByText(releaseTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
