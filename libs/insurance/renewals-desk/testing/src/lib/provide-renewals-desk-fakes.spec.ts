import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { CoverRepository } from '@marketplace/entities/cover/data-access';
import {
  CoverRepositoryFake,
  coverMother,
} from '@marketplace/entities/cover/testing';
import { RenewalsDeskStore } from '@marketplace/insurance/renewals-desk/data-access';
import { provideRenewalsDeskFakes } from './provide-renewals-desk-fakes';

describe(provideRenewalsDeskFakes, () => {
  it('starts with a few covers', async () => {
    TestBed.configureTestingModule({
      providers: [provideRenewalsDeskFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(RenewalsDeskStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideRenewalsDeskFakes({
          covers: [coverMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(CoverRepositoryFake).getCovers()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideRenewalsDeskFakes()] });
    TestBed.inject(CoverRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CoverRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
