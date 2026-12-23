import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { recallTitle } from '@marketplace/entities/recall/model';
import {
  recallMother,
  provideRecallRepositoryFake,
  RecallRepositoryFake,
} from '@marketplace/entities/recall/testing';
import { RecallsPage } from './recalls-page';

describe(RecallsPage, () => {
  it('shows what there is', async () => {
    const one = recallMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideRecallRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(RecallRepositoryFake).setRecalls([one]);
    TestBed.createComponent(RecallsPage);

    expect(
      (await screen.findAllByText(recallTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
