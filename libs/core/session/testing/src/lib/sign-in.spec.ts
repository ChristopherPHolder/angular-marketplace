import { TestBed } from '@angular/core/testing';
import { Session } from '@marketplace/core/session/util';
import { provideSignedInUser, signIn, signOut } from './sign-in';
import { userMother } from './user-mother';

describe(provideSignedInUser, () => {
  it('starts the test with somebody signed in', () => {
    TestBed.configureTestingModule({
      providers: [provideSignedInUser(userMother.seller({ name: 'Cleo' }))],
    });

    expect(TestBed.inject(Session).user()).toMatchObject({
      name: 'Cleo',
      organization: 'Corner Shop',
    });
  });
});

describe(signIn, () => {
  it('signs somebody in and out during a test', () => {
    const session = TestBed.inject(Session);

    signIn(userMother.buyer({ name: 'Cleo' }));
    expect(session.user()).toMatchObject({ name: 'Cleo' });

    signOut();
    expect(session.isSignedIn()).toBe(false);
  });
});
