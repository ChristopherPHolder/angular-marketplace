import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { coverTitle } from '@marketplace/entities/cover/model';
import {
  coverMother,
  provideCoverRepositoryFake,
  CoverRepositoryFake,
} from '@marketplace/entities/cover/testing';
import { CoversPage } from './covers-page';

describe(CoversPage, () => {
  it('shows what there is', async () => {
    const one = coverMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCoverRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(CoverRepositoryFake).setCovers([one]);
    TestBed.createComponent(CoversPage);

    expect(
      (await screen.findAllByText(coverTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
