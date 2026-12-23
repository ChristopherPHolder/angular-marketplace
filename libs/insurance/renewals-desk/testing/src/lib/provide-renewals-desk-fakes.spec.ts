import { TestBed } from '@angular/core/testing';
import { CoverRepository } from '@marketplace/entities/cover/data-access';
import {
  CoverRepositoryFake,
  coverMother,
} from '@marketplace/entities/cover/testing';
import { provideRenewalsDeskFakes } from './provide-renewals-desk-fakes';

describe(provideRenewalsDeskFakes, () => {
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
