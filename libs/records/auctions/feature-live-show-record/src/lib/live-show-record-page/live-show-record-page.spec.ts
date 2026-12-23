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
import { liveShowTitle } from '@marketplace/entities/live-show/model';
import {
  liveShowMother,
  provideLiveShowRepositoryFake,
  LiveShowRepositoryFake,
} from '@marketplace/entities/live-show/testing';
import { LiveShowRecordPage } from './live-show-record-page';

describe(LiveShowRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = liveShowMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideLiveShowRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(LiveShowRepositoryFake).setLiveShows([one]);
    TestBed.createComponent(LiveShowRecordPage);

    expect(
      (await screen.findAllByText(liveShowTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
