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
import {
  SourceConnectionStatus,
  sourceConnectionTitle,
} from '@marketplace/entities/source-connection/model';
import {
  SourceConnectionRepositoryFake,
  sourceConnectionMother,
} from '@marketplace/entities/source-connection/testing';
import { provideSingleSignOnFakes } from '@marketplace/identity/single-sign-on/testing';
import { IdentityProviderPage } from '../identity-provider-page/identity-provider-page';

describe(IdentityProviderPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(sourceConnectionTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect
      .poll(() => document.title)
      .toContain(sourceConnectionTitle(ONE));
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

    expect(
      (await screen.findAllByText(sourceConnectionTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'setup' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Connect' }),
    );

    await expect
      .poll(() => fake.getSourceConnections())
      .toMatchObject([{ status: 'connected' }]);
  });

  const ONE = sourceConnectionMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: SourceConnectionStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideSingleSignOnFakes({ sourceConnections: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(SourceConnectionRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(IdentityProviderPage);
    return fake;
  }
});
