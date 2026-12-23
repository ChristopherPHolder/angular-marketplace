import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  TeamStoreFake,
  provideTeamFakes,
} from '@marketplace/selling/team/testing';
import { TeamRolesPage } from './team-roles-page';

describe(TeamRolesPage, () => {
  it('compares what the roles may do', async () => {
    openPage();

    const orders = await screen.findByRole('row', { name: /^Orders/ });
    const listings = screen.getByRole('row', { name: /^Listings/ });

    expect(within(orders).getAllByRole('img', { name: 'Yes' }).length).toBe(2);
    expect(within(listings).getByText('Only looks')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.getByText('People: 2')).toBeInstanceOf(HTMLElement);
  });

  it('gives a role more to do', async () => {
    const team = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Sales' }),
    );
    const money = within(screen.getByRole('radiogroup', { name: 'Money' }));

    await userEvent.click(money.getByRole('radio', { name: 'Only looks' }));
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));

    await expect
      .poll(() => roleOf(team, 'Sales')?.permissions)
      .toContain('earnings.payouts.view');
    expect(roleOf(team, 'Sales')?.permissions).toContain(
      'selling.sales.manage',
    );
    expect(screen.queryByRole('radiogroup')).toBeNull();
  });

  it('makes a new role once it has a name and something to do', async () => {
    const team = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'New role' }),
    );
    const save = screen.getByRole('button', { name: 'Save' });
    await userEvent.type(
      screen.getByLabelText('Name of the role'),
      'Photographer',
    );
    expect(save.hasAttribute('disabled')).toBe(true);

    const listings = within(
      screen.getByRole('radiogroup', { name: 'Listings' }),
    );
    await userEvent.click(listings.getByRole('radio', { name: 'Yes' }));
    await userEvent.click(save);

    await expect
      .poll(() => roleOf(team, 'Photographer')?.permissions)
      .toEqual(['selling.editor.view', 'selling.editor.manage']);
  });

  it('removes a role that nobody has', async () => {
    const team = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Bookkeeping' }),
    );

    await userEvent.click(
      screen.getByRole('button', { name: 'Remove this role' }),
    );

    await expect.poll(() => roleOf(team, 'Bookkeeping')).toBeUndefined();
  });

  it('never offers the role of owners', async () => {
    openPage();

    await screen.findByRole('button', { name: 'Change Sales' });
    expect(screen.queryByRole('button', { name: 'Change Owner' })).toBeNull();
  });

  it('lets nobody give more than they have', async () => {
    openPage({
      permissions: [
        'selling.team.view',
        'selling.team.manage',
        'selling.sales.view',
      ],
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'New role' }),
    );

    const orders = within(screen.getByRole('radiogroup', { name: 'Orders' }));
    const most = orders.getByRole<HTMLInputElement>('radio', { name: 'Yes' });
    const looks = orders.getByRole<HTMLInputElement>('radio', {
      name: 'Only looks',
    });
    expect(most.disabled).toBe(true);
    expect(looks.disabled).toBe(false);
    expect(screen.queryByRole('button', { name: /^Change / })).toBeNull();
  });

  function openPage(
    options: { readonly permissions?: readonly string[] } = {},
  ) {
    TestBed.configureTestingModule({
      providers: [provideTeamFakes(options), provideRouter([])],
    });
    TestBed.createComponent(TeamRolesPage);
    return TestBed.inject(TeamStoreFake);
  }

  const roleOf = (team: TeamStoreFake, name: string) =>
    team.getTeam().roles.find((role) => role.name === name);
});
