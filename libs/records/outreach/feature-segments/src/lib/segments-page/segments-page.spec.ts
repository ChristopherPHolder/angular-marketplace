import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { segmentTitle } from '@marketplace/entities/segment/model';
import {
  segmentMother,
  provideSegmentRepositoryFake,
  SegmentRepositoryFake,
} from '@marketplace/entities/segment/testing';
import { SegmentsPage } from './segments-page';

describe(SegmentsPage, () => {
  it('shows what there is', async () => {
    const one = segmentMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideSegmentRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(SegmentRepositoryFake).setSegments([one]);
    TestBed.createComponent(SegmentsPage);

    expect(
      (await screen.findAllByText(segmentTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
