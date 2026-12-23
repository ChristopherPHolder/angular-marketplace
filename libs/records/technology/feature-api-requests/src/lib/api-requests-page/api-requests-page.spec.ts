import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { apiRequestTitle } from '@marketplace/entities/api-request/model';
import {
  apiRequestMother,
  provideApiRequestRepositoryFake,
  ApiRequestRepositoryFake,
} from '@marketplace/entities/api-request/testing';
import { ApiRequestsPage } from './api-requests-page';

describe(ApiRequestsPage, () => {
  it('shows what there is', async () => {
    const one = apiRequestMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideApiRequestRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(ApiRequestRepositoryFake).setApiRequests([one]);
    TestBed.createComponent(ApiRequestsPage);

    expect(
      (await screen.findAllByText(apiRequestTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
