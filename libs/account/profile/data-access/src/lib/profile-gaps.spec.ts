import { userMother } from '@marketplace/entities/user/testing';
import { profilePoints } from './profile-gaps';

describe(profilePoints, () => {
  it('knows what others can’t see yet', () => {
    const user = userMother.build({
      picture: undefined,
      about: 'Hi there',
      city: 'Port Alder',
      verified: true,
    });

    expect(
      profilePoints(user)
        .filter(({ isThere }) => !isThere)
        .map(({ part }) => part),
    ).toEqual(['picture', 'about']);
  });

  it('takes a few words about somebody', () => {
    const user = userMother.build({
      about: 'Restores wooden chairs since 1998.',
    });

    expect(profilePoints(user)).toContainEqual({
      part: 'about',
      isThere: true,
    });
  });
});
