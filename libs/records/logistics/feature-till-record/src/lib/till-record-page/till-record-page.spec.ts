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
import { tillTitle } from '@marketplace/entities/till/model';
import {
  tillMother,
  provideTillRepositoryFake,
  TillRepositoryFake,
} from '@marketplace/entities/till/testing';
import { TillRecordPage } from './till-record-page';

describe(TillRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = tillMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideTillRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(TillRepositoryFake).setTills([one]);
    TestBed.createComponent(TillRecordPage);

    expect((await screen.findAllByText(tillTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
