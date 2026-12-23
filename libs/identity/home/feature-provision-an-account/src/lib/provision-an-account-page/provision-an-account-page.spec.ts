import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { UserRepositoryFake } from '@marketplace/entities/user/testing';
import { provideHomeFakes } from '@marketplace/identity/home/testing';
import { ProvisionAnAccountPage } from '../provision-an-account-page/provision-an-account-page';

describe(ProvisionAnAccountPage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({ Name: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the account' }),
    );

    expect(
      await screen.findByText(
        'The account exists and an invitation is on its way.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(UserRepositoryFake).getUsers()).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the account' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(TestBed.inject(UserRepositoryFake).getUsers()).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(UserRepositoryFake).refuse(503);
    await fillInForm({ Name: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the account' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideHomeFakes({ users: [] }),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(ProvisionAnAccountPage);
  }
});
