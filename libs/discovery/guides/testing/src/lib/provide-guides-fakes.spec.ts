import { TestBed } from '@angular/core/testing';
import { GuidesStore } from '@marketplace/discovery/guides/data-access';
import { GuideRepository } from '@marketplace/entities/guide/data-access';
import {
  GuideRepositoryFake,
  guideMother,
} from '@marketplace/entities/guide/testing';
import { provideGuidesFakes } from './provide-guides-fakes';

describe(provideGuidesFakes, () => {
  it('starts with a few guides', async () => {
    TestBed.configureTestingModule({ providers: [provideGuidesFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(GuidesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideGuidesFakes({ guides: [guideMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(GuideRepositoryFake).getGuides()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideGuidesFakes()] });
    TestBed.inject(GuideRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(GuideRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
