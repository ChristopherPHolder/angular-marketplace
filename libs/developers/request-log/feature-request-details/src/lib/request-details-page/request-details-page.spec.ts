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
import { provideRequestLogFakes } from '@marketplace/developers/request-log/testing';
import { apiRequestTitle } from '@marketplace/entities/api-request/model';
import {
  ApiRequestRepositoryFake,
  apiRequestMother,
} from '@marketplace/entities/api-request/testing';
import { RequestDetailsPage } from '../request-details-page/request-details-page';

describe(RequestDetailsPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(apiRequestTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(apiRequestTitle(ONE));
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
      (await screen.findAllByText(apiRequestTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  const ONE = apiRequestMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
  }: {
    readonly id?: string;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideRequestLogFakes({ apiRequests: [ONE] }),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(ApiRequestRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(RequestDetailsPage);
    return fake;
  }
});
