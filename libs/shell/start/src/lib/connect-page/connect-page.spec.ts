import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { Session } from '@marketplace/core/session/util';
import { ConnectPage } from './connect-page';

const ASKING = 'client_id=helper&scope=marketplace%20offline_access&sig=abc';
const GO_TO = 'http://127.0.0.1:33418/callback?code=1';

describe(ConnectPage, () => {
  it('lets a program in, with the question exactly as it came', async () => {
    const { api, assign } = mount();
    api.onPost('connections', { goTo: GO_TO });

    await screen.findByText('Helper wants to work for you');
    expect(screen.getByText(/127\.0\.0\.1:33418/)).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: 'Let it in' }));

    await expect.poll(() => assign.mock.calls).toEqual([[GO_TO]]);
    expect(api.writes.at(-1)).toMatchObject({
      path: 'connections',
      body: { asking: ASKING, isAllowed: true },
    });
  });

  it('comes back here after signing in', async () => {
    mount({ isSignedIn: false });

    const link = await screen.findByRole('link', { name: 'Sign in' });

    const { pathname, searchParams } = new URL(
      (link as HTMLAnchorElement).href,
    );
    expect(pathname).toBe('/sneakers/account/access');
    expect(searchParams.get('returnTo')).toBe(`/connect?${ASKING}`);
    expect(screen.queryByRole('button', { name: 'Let it in' })).toBeNull();
  });

  it('says so when an account is shared, or the question is too old', async () => {
    const { api } = mount();
    api.fail('POST', 'connections', 403);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Let it in' }),
    );
    await screen.findByText(/an account that people share/);

    TestBed.resetTestingModule();
    mount({ isTooOld: true });
    await screen.findByText(/This question is too old/);
  });

  function mount({ isSignedIn = true, isTooOld = false } = {}) {
    const assign = vi.fn<(address: string) => void>();
    const document = new Proxy(window.document, {
      get: (target, name) => {
        if (name === 'location') return { search: `?${ASKING}`, assign };
        const value: unknown = Reflect.get(target, name);
        return typeof value === 'function' ? value.bind(target) : value;
      },
    });
    TestBed.configureTestingModule({
      providers: [
        provideApiClientFake(),
        provideRouter([]),
        { provide: DOCUMENT, useValue: document },
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    api
      .onGet('markets', [{ market: 'sneakers' }])
      .onGet('demo-people', [])
      .onPost('connections/look', {
        name: 'Helper',
        returnsTo: '127.0.0.1:33418',
        worksForDemoPeople: false,
      });
    if (isTooOld) api.fail('POST', 'connections/look', 400);
    if (isSignedIn) {
      TestBed.inject(Session).use({
        id: 'demo:1',
        name: 'Ada Field',
        permissions: [],
      });
    }
    TestBed.createComponent(ConnectPage);
    return { api, assign };
  }
});
