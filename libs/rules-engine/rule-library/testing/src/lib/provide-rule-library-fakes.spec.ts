import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { AppRepository } from '@marketplace/entities/app/data-access';
import {
  AppRepositoryFake,
  appMother,
} from '@marketplace/entities/app/testing';
import { RuleLibraryStore } from '@marketplace/rules-engine/rule-library/data-access';
import { provideRuleLibraryFakes } from './provide-rule-library-fakes';

describe(provideRuleLibraryFakes, () => {
  it('starts with a few apps', async () => {
    TestBed.configureTestingModule({
      providers: [provideRuleLibraryFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(RuleLibraryStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideRuleLibraryFakes({ apps: [appMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(AppRepositoryFake).getApps()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideRuleLibraryFakes()] });
    TestBed.inject(AppRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(AppRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
