import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { seasonTitle } from '@marketplace/entities/season/model';
import {
  seasonMother,
  provideSeasonRepositoryFake,
  SeasonRepositoryFake,
} from '@marketplace/entities/season/testing';
import { SeasonsPage } from './seasons-page';

describe(SeasonsPage, () => {
  it('shows what there is', async () => {
    const one = seasonMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideSeasonRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(SeasonRepositoryFake).setSeasons([one]);
    TestBed.createComponent(SeasonsPage);

    expect(
      (await screen.findAllByText(seasonTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
