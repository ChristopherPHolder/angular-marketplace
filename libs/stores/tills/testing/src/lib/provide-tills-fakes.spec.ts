import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { TillRepository } from '@marketplace/entities/till/data-access';
import {
  TillRepositoryFake,
  tillMother,
} from '@marketplace/entities/till/testing';
import { TillsStore } from '@marketplace/stores/tills/data-access';
import { provideTillsFakes } from './provide-tills-fakes';

describe(provideTillsFakes, () => {
  it('starts with a few tills', async () => {
    TestBed.configureTestingModule({
      providers: [provideTillsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(TillsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideTillsFakes({ tills: [tillMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(TillRepositoryFake).getTills()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideTillsFakes()] });
    TestBed.inject(TillRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(TillRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
