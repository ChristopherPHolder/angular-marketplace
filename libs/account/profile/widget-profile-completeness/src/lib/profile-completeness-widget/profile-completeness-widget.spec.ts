import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideProfileFakes } from '@marketplace/account/profile/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { User } from '@marketplace/entities/user/model';
import { ProfileCompletenessOptions } from '../profile-completeness-options';
import { ProfileCompletenessWidget } from './profile-completeness-widget';

const COMPLETE: Partial<User> = {
  picture: { src: '/me.jpg', alt: '', width: 640, height: 640 },
  about: 'Restores wooden chairs since 1998.',
  city: 'Port Alder',
  verified: true,
};

describe(ProfileCompletenessWidget, () => {
  it('leads to what is missing', async () => {
    mountWidget({ ...COMPLETE, picture: undefined, verified: false });

    const links = await screen.findAllByRole('link');

    expect(
      links.map((link) => [link.textContent, link.getAttribute('href')]),
    ).toEqual([
      ['Add a picture of you', '/wheels/account/profile/profile'],
      [
        'Show us that you are you',
        '/wheels/account/verification/identity-check',
      ],
    ]);
    expect(screen.getByRole('meter').getAttribute('aria-valuetext')).toBe(
      '2 of 4 done',
    );
  });

  it('gets out of the way once a profile says everything', async () => {
    const element = mountWidget(COMPLETE);

    await expect.poll(() => element.children.length).toBe(0);
  });

  it('can say so instead', async () => {
    mountWidget(COMPLETE, { whenDone: 'say' });

    expect(await screen.findByText('A few words about you')).toBeInstanceOf(
      HTMLElement,
    );
  });

  function mountWidget(
    profile: Partial<User>,
    options: Partial<ProfileCompletenessOptions> = {},
  ): HTMLElement {
    TestBed.configureTestingModule({
      providers: [provideProfileFakes(profile), provideWidget({ options })],
    });
    return TestBed.createComponent(ProfileCompletenessWidget).nativeElement;
  }
});
