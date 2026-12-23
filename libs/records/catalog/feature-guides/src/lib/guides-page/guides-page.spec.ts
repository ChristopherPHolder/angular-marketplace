import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { guideTitle } from '@marketplace/entities/guide/model';
import {
  guideMother,
  provideGuideRepositoryFake,
  GuideRepositoryFake,
} from '@marketplace/entities/guide/testing';
import { GuidesPage } from './guides-page';

describe(GuidesPage, () => {
  it('shows what there is', async () => {
    const one = guideMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideGuideRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(GuideRepositoryFake).setGuides([one]);
    TestBed.createComponent(GuidesPage);

    expect(
      (await screen.findAllByText(guideTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
