import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { ConfigurationLoader } from './configuration-loader';
import { provideConfiguration } from './provide-configuration';

describe(ConfigurationLoader, () => {
  it('loads a market again after it was published', async () => {
    TestBed.configureTestingModule({
      providers: [provideApiClientFake(), provideConfiguration()],
    });
    const api = TestBed.inject(ApiClientFake);
    const loader = TestBed.inject(ConfigurationLoader);
    api.onGet('markets/homes/configuration', { name: 'Hearth' });
    await loader.load('homes');

    api.onGet('markets/homes/configuration', { name: 'Hearth & Home' });
    expect((await loader.load('homes')).name).toBe('Hearth');
    loader.forget('homes');

    expect((await loader.load('homes')).name).toBe('Hearth & Home');
  });
});
