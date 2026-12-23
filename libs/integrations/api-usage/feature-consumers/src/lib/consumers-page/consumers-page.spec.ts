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
import { apiRequestTitle } from '@marketplace/entities/api-request/model';
import {
  ApiRequestRepositoryFake,
  apiRequestMother,
} from '@marketplace/entities/api-request/testing';
import {
  ApiUsageSeed,
  provideApiUsageFakes,
} from '@marketplace/integrations/api-usage/testing';
import { ConsumersPage } from '../consumers-page/consumers-page';

describe(ConsumersPage, () => {
  it('shows what there is', async () => {
    const apiRequests = apiRequestMother.list(3, {});
    await openPage({ apiRequests });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Consumers' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(apiRequestTitle(apiRequests[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      apiRequests: [
        apiRequestMother.build({ id: 'demo:1', path: 'Lantern' }),
        apiRequestMother.build({ id: 'demo:2', path: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ apiRequests: apiRequestMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const apiRequests = apiRequestMother.list(1, {});
    await openPage({ apiRequests }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ApiRequestRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(apiRequestTitle(apiRequests[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('removes what was chosen, after asking', async () => {
    await openPage({ apiRequests: apiRequestMother.list(2, {}) });

    await userEvent.click((await screen.findAllByRole('checkbox'))[1]);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Really remove them' }),
    );

    await expect
      .poll(
        () => TestBed.inject(ApiRequestRepositoryFake).getApiRequests().length,
      )
      .toBe(1);
  });

  async function openPage(seed: ApiUsageSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideApiUsageFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: ConsumersPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ApiRequestRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
