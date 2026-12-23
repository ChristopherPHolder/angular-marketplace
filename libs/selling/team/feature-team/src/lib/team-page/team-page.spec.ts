import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  TeamStoreFake,
  provideTeamFakes,
} from '@marketplace/selling/team/testing';
import { TeamPage } from './team-page';

describe(TeamPage, () => {
  it('shows who works here, and who hasn’t come yet', async () => {
    openPage();

    const row = await rowOf('Cleo Marsh');
    expect(row.getByText(/Invited/)).toBeInstanceOf(HTMLElement);
    expect((await rowOf('Bo Lindqvist')).queryByText(/Invited/)).toBeNull();
  });

  it('gives somebody another role', async () => {
    const team = openPage();
    const role = await screen.findByRole('combobox', {
      name: 'Role of Bo Lindqvist',
    });

    await userEvent.selectOptions(role, 'books');

    await expect
      .poll(() => team.getTeam().members.find(({ id }) => id === 'team:2'))
      .toMatchObject({ roleId: 'books' });
  });

  it('leaves their own role to somebody else', async () => {
    openPage();

    const row = await rowOf('Ada Buyer');
    expect(row.getByText('That is you')).toBeInstanceOf(HTMLElement);
    expect(row.queryByRole('combobox')).toBeNull();
  });

  it('asks before it removes somebody', async () => {
    const team = openPage();
    const remove = await screen.findByRole('button', {
      name: 'Remove Bo Lindqvist',
    });

    await userEvent.click(remove);
    const dialog = within(await screen.findByRole('dialog'));
    expect(team.getTeam().members.length).toBe(3);
    await userEvent.click(dialog.getByRole('button', { name: 'Remove' }));

    await expect.poll(() => screen.queryByText('Bo Lindqvist')).toBeNull();
  });

  it('asks somebody to help, with as little as possible to begin with', async () => {
    const team = openPage();
    await userEvent.type(await screen.findByLabelText('Name'), 'Dov Reeve');
    await userEvent.type(screen.getByLabelText('Email'), 'dov@mail.invalid');

    await userEvent.click(screen.getByRole('button', { name: 'Invite' }));

    expect(
      await screen.findByText(/dov@mail.invalid, and choose/),
    ).toBeInstanceOf(HTMLElement);
    expect(team.getTeam().members.at(-1)).toMatchObject({
      name: 'Dov Reeve',
      roleId: 'books',
    });
  });

  it('says why somebody can’t be asked', async () => {
    const team = openPage();
    await userEvent.type(await screen.findByLabelText('Name'), 'Bo Lindqvist');
    await userEvent.type(screen.getByLabelText('Email'), 'bo@mail.invalid');
    team.refuse(409);

    await userEvent.click(screen.getByRole('button', { name: 'Invite' }));

    expect(await screen.findByText(/They work here already/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('only shows the team to who may only look', async () => {
    openPage({ permissions: ['selling.team.view'] });

    await screen.findByText('Bo Lindqvist');
    expect(screen.queryByRole('combobox')).toBeNull();
    expect(screen.queryByLabelText('Email')).toBeNull();
  });

  it('says so where somebody else keeps the accounts', async () => {
    const team = openPage({ status: 405 });

    expect(await screen.findByText(/accounts somewhere else/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(team.getTeam().members.length).toBe(3);
  });

  function openPage({
    status,
    permissions,
  }: {
    readonly status?: number;
    readonly permissions?: readonly string[];
  } = {}) {
    TestBed.configureTestingModule({
      providers: [provideTeamFakes({ permissions }), provideRouter([])],
    });
    const team = TestBed.inject(TeamStoreFake);
    team.refuse(status);
    TestBed.createComponent(TeamPage);
    return team;
  }

  async function rowOf(name: string) {
    const row = (await screen.findByText(name)).closest('li');
    return within(row as HTMLElement);
  }
});
