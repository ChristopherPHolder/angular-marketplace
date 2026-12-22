import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideSecurityFakes } from '@marketplace/account/security/testing';
import { AccountSecurityFake } from '@marketplace/core/authentication/testing';
import { SessionsPage } from './sessions-page';

describe(SessionsPage, () => {
  it('offers to sign out every device but this one', async () => {
    openPage();

    expect(await devices()).toHaveLength(2);
    expect(screen.getByText('Firefox on Linux').textContent).toContain(
      'This device',
    );
    expect(screen.getAllByRole('button', { name: /^Sign out / })).toHaveLength(
      2,
    );
    expect(screen.queryByRole('button', { name: 'Sign out Linux' })).toBeNull();
  });

  it('signs out a phone somebody lost', async () => {
    const { account } = openPage();

    await press('Sign out iPhone');

    await expect.poll(devices).toHaveLength(1);
    expect(await account.devices()).toMatchObject([{ isThisOne: true }]);
    expect(
      screen.queryByRole('button', { name: 'Sign out everywhere else' }),
    ).toBeNull();
  });

  it('signs out everything else at once', async () => {
    const { account } = openPage();

    await press('Sign out everywhere else');

    await expect.poll(devices).toHaveLength(1);
    expect(await account.devices()).toHaveLength(1);
  });

  const devices = () => screen.findAllByRole('listitem');
  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  function openPage() {
    TestBed.configureTestingModule({ providers: [provideSecurityFakes()] });
    TestBed.createComponent(SessionsPage);
    return { account: TestBed.inject(AccountSecurityFake) };
  }
});
