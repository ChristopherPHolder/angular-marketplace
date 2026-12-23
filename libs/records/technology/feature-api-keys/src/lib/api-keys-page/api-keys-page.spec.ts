import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { apiKeyTitle } from '@marketplace/entities/api-key/model';
import {
  apiKeyMother,
  provideApiKeyRepositoryFake,
  ApiKeyRepositoryFake,
} from '@marketplace/entities/api-key/testing';
import { ApiKeysPage } from './api-keys-page';

describe(ApiKeysPage, () => {
  it('shows what there is', async () => {
    const one = apiKeyMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideApiKeyRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(ApiKeyRepositoryFake).setApiKeys([one]);
    TestBed.createComponent(ApiKeysPage);

    expect(
      (await screen.findAllByText(apiKeyTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
