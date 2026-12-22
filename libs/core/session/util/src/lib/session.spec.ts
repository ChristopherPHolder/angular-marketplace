import { TestBed } from '@angular/core/testing';
import { Session } from './session';

describe(Session, () => {
  it('starts with a visitor', () => {
    expect(TestBed.inject(Session).isSignedIn()).toBe(false);
  });

  it('knows who signed in', () => {
    const session = TestBed.inject(Session);

    session.use({ id: '1', name: 'Ada', permissions: [] });

    expect(session.user()).toMatchObject({ name: 'Ada' });
    expect(session.isSignedIn()).toBe(true);
  });
});
