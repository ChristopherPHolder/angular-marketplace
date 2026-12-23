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
import { releaseTitle } from '@marketplace/entities/release/model';
import {
  releaseMother,
  provideReleaseRepositoryFake,
  ReleaseRepositoryFake,
} from '@marketplace/entities/release/testing';
import { ReleaseRecordPage } from './release-record-page';

describe(ReleaseRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = releaseMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideReleaseRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(ReleaseRepositoryFake).setReleases([one]);
    TestBed.createComponent(ReleaseRecordPage);

    expect(
      (await screen.findAllByText(releaseTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
