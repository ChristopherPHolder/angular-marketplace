import { TestBed } from '@angular/core/testing';
import { UserRepository } from '@marketplace/entities/user/data-access';
import { provideProfileFakes } from './provide-profile-fakes';

describe(provideProfileFakes, () => {
  it('knows whoever is signed in, the way a test says', async () => {
    TestBed.configureTestingModule({
      providers: [provideProfileFakes({ city: 'Port Alder' })],
    });

    await expect(
      TestBed.inject(UserRepository).get('demo:1'),
    ).resolves.toMatchObject({ name: 'Ada Buyer', city: 'Port Alder' });
  });
});
