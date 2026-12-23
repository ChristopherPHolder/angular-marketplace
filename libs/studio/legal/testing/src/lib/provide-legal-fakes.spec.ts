import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { MarketRepository } from '@marketplace/entities/market/data-access';
import {
  MarketRepositoryFake,
  marketMother,
} from '@marketplace/entities/market/testing';
import { LegalStore } from '@marketplace/studio/legal/data-access';
import { provideLegalFakes } from './provide-legal-fakes';

describe(provideLegalFakes, () => {
  it('starts with a few markets', async () => {
    TestBed.configureTestingModule({
      providers: [provideLegalFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(LegalStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideLegalFakes({ markets: [marketMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(MarketRepositoryFake).getMarkets()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideLegalFakes()] });
    TestBed.inject(MarketRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(MarketRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
