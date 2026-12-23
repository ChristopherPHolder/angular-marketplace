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
import { seasonTitle } from '@marketplace/entities/season/model';
import {
  seasonMother,
  provideSeasonRepositoryFake,
  SeasonRepositoryFake,
} from '@marketplace/entities/season/testing';
import { SeasonRecordPage } from './season-record-page';

describe(SeasonRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = seasonMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideSeasonRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(SeasonRepositoryFake).setSeasons([one]);
    TestBed.createComponent(SeasonRecordPage);

    expect(
      (await screen.findAllByText(seasonTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
