import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideProfileFakes } from '@marketplace/account/profile/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { User } from '@marketplace/entities/user/model';
import { UserRepositoryFake } from '@marketplace/entities/user/testing';
import { ProfilePage } from './profile-page';

describe(ProfilePage, () => {
  it('shows what others will see while somebody types', async () => {
    openPage({ city: 'Port Alder', about: 'Sails on Sundays.' });

    await fillInForm({ City: 'Low Harbour' });

    const card = await othersSee();
    expect(await card.findByText('Low Harbour')).toBeInstanceOf(HTMLElement);
    expect(card.getByText('Sails on Sundays.')).toBeInstanceOf(HTMLElement);
  });

  it('saves only once somebody says so', async () => {
    const users = openPage({ city: 'Port Alder' });

    await fillInForm({ City: 'Low Harbour' });
    expect(users.getUsers()[0].city).toBe('Port Alder');
    await press('Save your profile');

    expect(await screen.findByText('Saved')).toBeInstanceOf(HTMLElement);
    expect(users.getUsers()[0].city).toBe('Low Harbour');
  });

  it('takes the picture away', async () => {
    const users = openPage({
      picture: { src: '/me.jpg', alt: '', width: 640, height: 640 },
    });

    await press('Remove your picture');

    expect(
      await screen.findByRole('button', { name: 'Add a picture of you' }),
    ).toBeInstanceOf(HTMLElement);
    expect(users.getUsers()[0].picture).toBeFalsy();
  });

  it('keeps what was typed when saving fails', async () => {
    const users = openPage();
    await fillInForm({ City: 'Low Harbour' });
    users.refuse(503);

    await press('Save your profile');

    expect(await screen.findByText(/That didn’t work/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.getByRole('textbox', { name: /City/ })).toHaveProperty(
      'value',
      'Low Harbour',
    );
  });

  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  async function othersSee() {
    const heading = await screen.findByRole('heading', {
      name: 'What others see',
    });
    return within(heading.parentElement as HTMLElement);
  }

  function openPage(profile?: Partial<User>) {
    TestBed.configureTestingModule({
      providers: [provideProfileFakes(profile)],
    });
    TestBed.createComponent(ProfilePage);
    return TestBed.inject(UserRepositoryFake);
  }
});
