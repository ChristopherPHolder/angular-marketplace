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
import { apiKeyTitle } from '@marketplace/entities/api-key/model';
import {
  apiKeyMother,
  provideApiKeyRepositoryFake,
  ApiKeyRepositoryFake,
} from '@marketplace/entities/api-key/testing';
import { ApiKeyRecordPage } from './api-key-record-page';

describe(ApiKeyRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = apiKeyMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideApiKeyRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(ApiKeyRepositoryFake).setApiKeys([one]);
    TestBed.createComponent(ApiKeyRecordPage);

    expect(
      (await screen.findAllByText(apiKeyTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
