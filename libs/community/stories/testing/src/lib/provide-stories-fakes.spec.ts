import { TestBed } from '@angular/core/testing';
import { StoriesStore } from '@marketplace/community/stories/data-access';
import { GuideRepository } from '@marketplace/entities/guide/data-access';
import {
  GuideRepositoryFake,
  guideMother,
} from '@marketplace/entities/guide/testing';
import { provideStoriesFakes } from './provide-stories-fakes';

describe(provideStoriesFakes, () => {
  it('starts with a few guides', async () => {
    TestBed.configureTestingModule({ providers: [provideStoriesFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(StoriesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideStoriesFakes({ guides: [guideMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(GuideRepositoryFake).getGuides()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideStoriesFakes()] });
    TestBed.inject(GuideRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(GuideRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
