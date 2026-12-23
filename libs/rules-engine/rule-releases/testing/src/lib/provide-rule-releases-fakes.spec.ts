import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ReleaseRepository } from '@marketplace/entities/release/data-access';
import {
  ReleaseRepositoryFake,
  releaseMother,
} from '@marketplace/entities/release/testing';
import { RuleReleasesStore } from '@marketplace/rules-engine/rule-releases/data-access';
import { provideRuleReleasesFakes } from './provide-rule-releases-fakes';

describe(provideRuleReleasesFakes, () => {
  it('starts with a few releases', async () => {
    TestBed.configureTestingModule({
      providers: [provideRuleReleasesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(RuleReleasesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideRuleReleasesFakes({
          releases: [releaseMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ReleaseRepositoryFake).getReleases()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideRuleReleasesFakes()] });
    TestBed.inject(ReleaseRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ReleaseRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
