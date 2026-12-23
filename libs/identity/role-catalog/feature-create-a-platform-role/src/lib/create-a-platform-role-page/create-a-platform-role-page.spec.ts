import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { RoleRepositoryFake } from '@marketplace/entities/role/testing';
import { provideRoleCatalogFakes } from '@marketplace/identity/role-catalog/testing';
import { CreateAPlatformRolePage } from '../create-a-platform-role-page/create-a-platform-role-page';

describe(CreateAPlatformRolePage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({ Name: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the role' }),
    );

    expect(
      await screen.findByText(
        'The role is saved. Assign it when you have checked it.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(RoleRepositoryFake).getRoles()).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the role' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(TestBed.inject(RoleRepositoryFake).getRoles()).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(RoleRepositoryFake).refuse(503);
    await fillInForm({ Name: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the role' }),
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
        provideRoleCatalogFakes({ roles: [] }),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(CreateAPlatformRolePage);
  }
});
