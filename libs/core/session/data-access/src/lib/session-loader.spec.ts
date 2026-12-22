import {
  ApplicationInitStatus,
  PLATFORM_ID,
  TransferState,
  inject,
  provideEnvironmentInitializer,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { Subject, firstValueFrom } from 'rxjs';
import { Session } from '@marketplace/core/session/util';
import { provideSession } from './provide-session';
import { SessionLoader } from './session-loader';

describe(SessionLoader, () => {
  it('knows who is here before the app starts', async () => {
    const { session } = await startSession((api) => api.onGet('session', ada));

    expect(session.user()).toEqual(ada);
  });

  it('treats a refusal as a visitor', async () => {
    const { session } = await startSession((api) =>
      api.fail('GET', 'session', 401),
    );

    expect(session.isSignedIn()).toBe(false);
  });

  it('still starts when the backend is down', async () => {
    const { session } = await startSession((api) =>
      api.fail('GET', 'session', 503),
    );

    expect(session.isSignedIn()).toBe(false);
  });

  it('starts the browser with what the server found out', async () => {
    const sentAlong = await renderOnServer((api) => api.onGet('session', ada));

    const { session, api } = await startSession(
      (api) => api.fail('GET', 'session', 503),
      sentAlong,
    );

    expect(session.user()).toEqual(ada);
    expect(api.reads).toEqual([]);
  });

  it('ignores an answer from before somebody signed in', async () => {
    const { session, api, loader } = await startSession((api) =>
      api.onGet('session', null),
    );
    const answer = new Subject<null>();
    api.onGet('session', firstValueFrom(answer));
    const refreshed = loader.refresh();

    loader.use(ada);
    answer.next(null);
    await refreshed;

    expect(session.user()).toEqual(ada);
  });

  it('follows a change in another tab', async () => {
    const { session, api } = await startSession((api) =>
      api.onGet('session', ada),
    );
    const otherTab = new BroadcastChannel('marketplace:session');
    onTestFinished(() => otherTab.close());

    api.onGet('session', ben);
    otherTab.postMessage('changed');

    await expect.poll(() => session.user()).toEqual(ben);
  });

  const ada = { id: '1', name: 'Ada', permissions: [] };
  const ben = { id: '2', name: 'Ben', permissions: [] };

  /** @returns what the page carries to the browser */
  async function renderOnServer(arrange: (api: ApiClientFake) => unknown) {
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
    });
    await startSession(arrange);
    const sentAlong = TestBed.inject(TransferState);
    TestBed.resetTestingModule();
    return sentAlong;
  }

  async function startSession(
    arrange: (api: ApiClientFake) => unknown,
    sentAlong = new TransferState(),
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideApiClientFake(),
        provideEnvironmentInitializer(() => arrange(inject(ApiClientFake))),
        provideSession(),
        { provide: TransferState, useValue: sentAlong },
      ],
    });
    await TestBed.inject(ApplicationInitStatus).donePromise;
    return {
      session: TestBed.inject(Session),
      loader: TestBed.inject(SessionLoader),
      api: TestBed.inject(ApiClientFake),
    };
  }
});
