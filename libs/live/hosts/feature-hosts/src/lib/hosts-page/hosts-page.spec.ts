import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { userTitle } from '@marketplace/entities/user/model';
import {
  UserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import { HostsSeed, provideHostsFakes } from '@marketplace/live/hosts/testing';
import { HostsPage } from '../hosts-page/hosts-page';

describe(HostsPage, () => {
  it('shows what there is', async () => {
    const users = userMother.list(3, { role: 'seller' });
    await openPage({ users });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Hosts' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(userTitle(users[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      users: [
        userMother.build({ id: 'demo:1', name: 'Lantern', role: 'seller' }),
        userMother.build({ id: 'demo:2', name: 'Compass', role: 'seller' }),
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
      { users: userMother.list(2, { role: 'seller' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const users = userMother.list(1, { role: 'seller' });
    await openPage({ users }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(UserRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(userTitle(users[0]))).length,
    ).toBeGreaterThan(0);
  });

  async function openPage(seed: HostsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideHostsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: HostsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(UserRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
