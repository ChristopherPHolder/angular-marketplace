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
import { coverTitle } from '@marketplace/entities/cover/model';
import {
  coverMother,
  provideCoverRepositoryFake,
  CoverRepositoryFake,
} from '@marketplace/entities/cover/testing';
import { CoverRecordPage } from './cover-record-page';

describe(CoverRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = coverMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCoverRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(CoverRepositoryFake).setCovers([one]);
    TestBed.createComponent(CoverRecordPage);

    expect(
      (await screen.findAllByText(coverTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
