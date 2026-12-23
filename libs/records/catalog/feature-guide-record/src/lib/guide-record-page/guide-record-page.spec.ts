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
import { guideTitle } from '@marketplace/entities/guide/model';
import {
  guideMother,
  provideGuideRepositoryFake,
  GuideRepositoryFake,
} from '@marketplace/entities/guide/testing';
import { GuideRecordPage } from './guide-record-page';

describe(GuideRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = guideMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideGuideRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(GuideRepositoryFake).setGuides([one]);
    TestBed.createComponent(GuideRecordPage);

    expect(
      (await screen.findAllByText(guideTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
