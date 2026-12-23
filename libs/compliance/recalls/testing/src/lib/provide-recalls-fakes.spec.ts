import { TestBed } from '@angular/core/testing';
import { RecallsStore } from '@marketplace/compliance/recalls/data-access';
import { RecallRepository } from '@marketplace/entities/recall/data-access';
import {
  RecallRepositoryFake,
  recallMother,
} from '@marketplace/entities/recall/testing';
import { provideRecallsFakes } from './provide-recalls-fakes';

describe(provideRecallsFakes, () => {
  it('starts with a few recalls', async () => {
    TestBed.configureTestingModule({ providers: [provideRecallsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(RecallsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideRecallsFakes({
          recalls: [recallMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(RecallRepositoryFake).getRecalls()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideRecallsFakes()] });
    TestBed.inject(RecallRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(RecallRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
