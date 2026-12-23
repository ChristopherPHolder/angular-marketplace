import {
  HttpClient,
  provideHttpClient,
  withInterceptors,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideSession } from '@marketplace/core/session/data-access';
import { userMother } from '@marketplace/core/session/testing';
import { Session } from '@marketplace/core/session/util';
import { answerRefusals } from './refusals';

const OFFERS = '/api/markets/shoes/offers';

describe(answerRefusals, () => {
  it('lets somebody whose session is over sign in and come back', async () => {
    const { http, refuse, router } = await setUp();

    http.post(OFFERS, {}).subscribe({ error: vi.fn() });
    refuse(OFFERS, 401);

    await expect
      .poll(() => router.url)
      .toBe('/shoes/sign-in?returnTo=%2Fshoes%2Flisting');
    expect(TestBed.inject(Session).isSignedIn()).toBe(false);
  });

  it('lets somebody who only looks go on as a visitor', async () => {
    const { http, refuse, router } = await setUp();

    http.get(OFFERS).subscribe({ error: vi.fn() });
    refuse(OFFERS, 401);

    await expect.poll(() => TestBed.inject(Session).isSignedIn()).toBe(false);
    expect(router.url).toBe('/shoes/listing');
  });

  it('asks once what somebody may do now, however much was refused', async () => {
    const { http, refuse, api } = await setUp();
    const asked = vi.spyOn(api, 'get');
    api.onGet('session', userMother.buyer({ permissions: ['bag.use'] }));

    for (const id of ['1', '2']) {
      http.put(`${OFFERS}/${id}`, {}).subscribe({ error: vi.fn() });
      refuse(`${OFFERS}/${id}`, 403);
    }

    await expect
      .poll(() => TestBed.inject(Session).user()?.permissions)
      .toEqual(['bag.use']);
    expect(asked).toHaveBeenCalledTimes(1);
  });

  it('says why nothing happened', async () => {
    const { http, refuse } = await setUp();

    http.post(OFFERS, {}).subscribe({ error: vi.fn() });
    refuse(OFFERS, 403);

    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'session.refused', tone: 'warning' },
    ]);
  });

  it('leaves a wrong password to the page that asked for it', async () => {
    const { http, refuse, router } = await setUp();

    http.post('/api/session', {}).subscribe({ error: vi.fn() });
    refuse('/api/session', 401);

    expect(TestBed.inject(Session).isSignedIn()).toBe(true);
    expect(router.url).toBe('/shoes/listing');
  });

  /** Somebody is signed in and looks at a page; the backend forgot them. */
  async function setUp() {
    @Component({ template: '' })
    class Page {}

    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([answerRefusals])),
        provideHttpClientTesting(),
        provideApiClientFake(),
        { provide: ErrorReporter, useValue: { report: vi.fn() } },
        provideSession(),
        provideMarket({ market: 'shoes' }),
        provideRouter([{ path: '**', component: Page }]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet('session', null);
    await RouterTestingHarness.create('/shoes/listing');
    TestBed.inject(Session).use(userMother.buyer());
    const backend = TestBed.inject(HttpTestingController);

    return {
      api,
      http: TestBed.inject(HttpClient),
      router: TestBed.inject(Router),
      refuse: (url: string, status: number) =>
        backend.expectOne(url).flush(null, { status, statusText: 'No' }),
    };
  }
});
