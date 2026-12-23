import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { RoleRepository } from '@marketplace/entities/role/data-access';
import {
  RoleRepositoryFake,
  roleMother,
} from '@marketplace/entities/role/testing';
import { AccessToDataStore } from '@marketplace/reporting/access-to-data/data-access';
import { provideAccessToDataFakes } from './provide-access-to-data-fakes';

describe(provideAccessToDataFakes, () => {
  it('starts with a few roles', async () => {
    TestBed.configureTestingModule({
      providers: [provideAccessToDataFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AccessToDataStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAccessToDataFakes({
          roles: [roleMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(RoleRepositoryFake).getRoles()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideAccessToDataFakes()] });
    TestBed.inject(RoleRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(RoleRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
