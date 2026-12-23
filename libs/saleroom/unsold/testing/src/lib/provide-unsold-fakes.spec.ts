import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { LotRepository } from '@marketplace/entities/lot/data-access';
import {
  LotRepositoryFake,
  lotMother,
} from '@marketplace/entities/lot/testing';
import { UnsoldStore } from '@marketplace/saleroom/unsold/data-access';
import { provideUnsoldFakes } from './provide-unsold-fakes';

describe(provideUnsoldFakes, () => {
  it('starts with a few lots', async () => {
    TestBed.configureTestingModule({
      providers: [provideUnsoldFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(UnsoldStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideUnsoldFakes({ lots: [lotMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(LotRepositoryFake).getLots()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideUnsoldFakes()] });
    TestBed.inject(LotRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(LotRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
