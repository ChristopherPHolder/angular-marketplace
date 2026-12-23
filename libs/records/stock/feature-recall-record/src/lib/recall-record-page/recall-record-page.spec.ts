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
import { recallTitle } from '@marketplace/entities/recall/model';
import {
  recallMother,
  provideRecallRepositoryFake,
  RecallRepositoryFake,
} from '@marketplace/entities/recall/testing';
import { RecallRecordPage } from './recall-record-page';

describe(RecallRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = recallMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideRecallRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(RecallRepositoryFake).setRecalls([one]);
    TestBed.createComponent(RecallRecordPage);

    expect(
      (await screen.findAllByText(recallTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
