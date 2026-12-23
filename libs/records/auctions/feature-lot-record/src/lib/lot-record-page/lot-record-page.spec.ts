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
import { lotTitle } from '@marketplace/entities/lot/model';
import {
  lotMother,
  provideLotRepositoryFake,
  LotRepositoryFake,
} from '@marketplace/entities/lot/testing';
import { LotRecordPage } from './lot-record-page';

describe(LotRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = lotMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideLotRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(LotRepositoryFake).setLots([one]);
    TestBed.createComponent(LotRecordPage);

    expect((await screen.findAllByText(lotTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
