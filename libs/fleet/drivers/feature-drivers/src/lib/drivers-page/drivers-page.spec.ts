import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { userTitle } from '@marketplace/entities/user/model';
import {
  UserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import {
  DriversSeed,
  provideDriversFakes,
} from '@marketplace/fleet/drivers/testing';
import { DriversPage } from '../drivers-page/drivers-page';

describe(DriversPage, () => {
  it('shows what there is', async () => {
    const users = userMother.list(3, { role: 'staff' });
    await openPage({ users });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Drivers' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(userTitle(users[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      users: [
        userMother.build({ id: 'demo:1', name: 'Lantern', role: 'staff' }),
        userMother.build({ id: 'demo:2', name: 'Compass', role: 'staff' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { users: userMother.list(2, { role: 'staff' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const users = userMother.list(1, { role: 'staff' });
    await openPage({ users }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(UserRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(userTitle(users[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      users: userMother.list(2, { role: 'staff', status: 'active' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Block (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(UserRepositoryFake)
          .getUsers()
          .map(({ status }) => status),
      )
      .toEqual(['blocked', 'blocked']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = userMother.list(2, { role: 'staff' });
    await openPage(
      {
        users: [
          { ...first, status: 'active' },
          { ...second, status: 'invited' },
        ],
      },
      '?status=invited',
    );

    expect(
      (await screen.findAllByText(userTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(userTitle(first))).toEqual([]);
  });

  async function openPage(seed: DriversSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideDriversFakes(seed),
        provideRouter(
          [{ path: 'page', component: DriversPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(UserRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
