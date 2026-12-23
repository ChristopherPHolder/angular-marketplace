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
import { segmentTitle } from '@marketplace/entities/segment/model';
import {
  segmentMother,
  provideSegmentRepositoryFake,
  SegmentRepositoryFake,
} from '@marketplace/entities/segment/testing';
import { SegmentRecordPage } from './segment-record-page';

describe(SegmentRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = segmentMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideSegmentRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(SegmentRepositoryFake).setSegments([one]);
    TestBed.createComponent(SegmentRecordPage);

    expect(
      (await screen.findAllByText(segmentTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
