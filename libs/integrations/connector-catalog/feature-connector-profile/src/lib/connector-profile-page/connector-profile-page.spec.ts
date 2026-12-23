import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { AppStatus, appTitle } from '@marketplace/entities/app/model';
import {
  AppRepositoryFake,
  appMother,
} from '@marketplace/entities/app/testing';
import { provideConnectorCatalogFakes } from '@marketplace/integrations/connector-catalog/testing';
import { ConnectorProfilePage } from '../connector-profile-page/connector-profile-page';

describe(ConnectorProfilePage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect((await screen.findAllByText(appTitle(ONE))).length).toBeGreaterThan(
      0,
    );
    await expect.poll(() => document.title).toContain(appTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect((await screen.findAllByText(appTitle(ONE))).length).toBeGreaterThan(
      0,
    );
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'review' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Put it online' }),
    );

    await expect.poll(() => fake.getApps()).toMatchObject([{ status: 'live' }]);
  });

  const ONE = appMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: AppStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideConnectorCatalogFakes({ apps: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(AppRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ConnectorProfilePage);
    return fake;
  }
});
