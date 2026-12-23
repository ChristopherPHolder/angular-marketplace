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
import { apiRequestTitle } from '@marketplace/entities/api-request/model';
import {
  apiRequestMother,
  provideApiRequestRepositoryFake,
  ApiRequestRepositoryFake,
} from '@marketplace/entities/api-request/testing';
import { ApiRequestRecordPage } from './api-request-record-page';

describe(ApiRequestRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = apiRequestMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideApiRequestRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(ApiRequestRepositoryFake).setApiRequests([one]);
    TestBed.createComponent(ApiRequestRecordPage);

    expect(
      (await screen.findAllByText(apiRequestTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
