import { DOCUMENT, PLATFORM_ID, REQUEST, TransferState } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Experiments } from '@marketplace/core/experiments/util';
import { provideExperiments } from './provide-experiments';

describe(provideExperiments, () => {
  it('shows the normal version on the first page, which proxies share', () => {
    const { variants, sentAlong } = renderOnServer();

    expect(variants).toEqual(NORMAL);
    expect(openInBrowser({ sentAlong }).variants).toEqual(NORMAL);
  });

  it('shows the same on every page after that', () => {
    const { cookie } = openInBrowser();
    const { variants, sentAlong } = renderOnServer(cookie);

    expect(variants).not.toEqual(NORMAL);
    expect(openInBrowser({ cookie, sentAlong }).variants).toEqual(variants);
    expect(renderOnServer(cookie).variants).toEqual(variants);
  });

  it('keeps what the server drew when another tab was faster', () => {
    const { sentAlong } = renderOnServer();
    const { cookie } = openInBrowser();

    expect(openInBrowser({ cookie, sentAlong }).variants).toEqual(NORMAL);
  });

  it('leaves the number of the visitor out of the page', () => {
    const { sentAlong } = renderOnServer('visitor=ada-1815');

    expect(sentAlong.toJson()).not.toContain('ada-1815');
  });

  it('starts over when the cookie holds something strange', () => {
    const { cookie } = openInBrowser({ cookie: 'visitor=<script>' });

    expect(cookie).toMatch(/^visitor=[\w-]{36};/);
  });

  /** Enough of them that two visitors never see all the same by chance. */
  const EXPERIMENTS = Array.from({ length: 64 }, (_, index) => `test-${index}`);
  const NORMAL = EXPERIMENTS.map(() => 'a');

  function openInBrowser({
    sentAlong = new TransferState(),
    cookie = '',
  } = {}) {
    const browser = { cookie };
    return {
      variants: readVariants([
        { provide: DOCUMENT, useValue: browser },
        { provide: TransferState, useValue: sentAlong },
      ]),
      cookie: browser.cookie,
    };
  }

  function renderOnServer(cookie = '') {
    const variants = readVariants([
      { provide: PLATFORM_ID, useValue: 'server' },
      {
        provide: REQUEST,
        useValue: { headers: new Headers({ cookie: `other=1; ${cookie}` }) },
      },
    ]);
    return { variants, sentAlong: TestBed.inject(TransferState) };
  }

  function readVariants(providers: readonly object[]) {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [...providers, provideExperiments()],
    });
    const experiments = TestBed.inject(Experiments);
    return EXPERIMENTS.map((name) => experiments.variantOf(name, ['a', 'b']));
  }
});
