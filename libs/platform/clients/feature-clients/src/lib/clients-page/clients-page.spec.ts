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
import { clientTitle } from '@marketplace/entities/client/model';
import {
  ClientRepositoryFake,
  clientMother,
} from '@marketplace/entities/client/testing';
import {
  ClientsSeed,
  provideClientsFakes,
} from '@marketplace/platform/clients/testing';
import { ClientsPage } from '../clients-page/clients-page';

describe(ClientsPage, () => {
  it('shows what there is', async () => {
    const clients = clientMother.list(3, {});
    await openPage({ clients });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Clients' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(clientTitle(clients[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      clients: [
        clientMother.build({ id: 'demo:1', name: 'Lantern' }),
        clientMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ clients: clientMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const clients = clientMother.list(1, {});
    await openPage({ clients }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ClientRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(clientTitle(clients[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ clients: clientMother.list(2, { status: 'trial' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Make active (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(ClientRepositoryFake)
          .getClients()
          .map(({ status }) => status),
      )
      .toEqual(['active', 'active']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = clientMother.list(2);
    await openPage(
      {
        clients: [
          { ...first, status: 'trial' },
          { ...second, status: 'active' },
        ],
      },
      '?status=active',
    );

    expect(
      (await screen.findAllByText(clientTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(clientTitle(first))).toEqual([]);
  });

  async function openPage(seed: ClientsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideClientsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: ClientsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ClientRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
