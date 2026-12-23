import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { RecallRepository } from '@marketplace/entities/recall/data-access';
import {
  RecallRepositoryFake,
  recallMother,
} from '@marketplace/entities/recall/testing';
import { ProductRecallsStore } from '@marketplace/trust-safety/product-recalls/data-access';
import { provideProductRecallsFakes } from './provide-product-recalls-fakes';

describe(provideProductRecallsFakes, () => {
  it('starts with a few recalls', async () => {
    TestBed.configureTestingModule({
      providers: [provideProductRecallsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ProductRecallsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideProductRecallsFakes({
          recalls: [recallMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(RecallRepositoryFake).getRecalls()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideProductRecallsFakes()],
    });
    TestBed.inject(RecallRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(RecallRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
