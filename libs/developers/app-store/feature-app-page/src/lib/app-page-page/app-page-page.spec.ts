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
import { provideAppStoreFakes } from '@marketplace/developers/app-store/testing';
import { appTitle } from '@marketplace/entities/app/model';
import {
  AppRepositoryFake,
  appMother,
} from '@marketplace/entities/app/testing';
import { AppPagePage } from '../app-page-page/app-page-page';

describe(AppPagePage, () => {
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

  const ONE = appMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
  }: {
    readonly id?: string;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideAppStoreFakes({ apps: [ONE] }),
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
    TestBed.createComponent(AppPagePage);
    return fake;
  }
});
