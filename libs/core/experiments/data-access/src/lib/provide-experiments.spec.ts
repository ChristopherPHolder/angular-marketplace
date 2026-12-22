import { DOCUMENT, PLATFORM_ID, REQUEST, TransferState } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Experiments } from '@marketplace/core/experiments/util';
import { provideExperiments } from './provide-experiments';

describe(provideExperiments, () => {
  it('shows the browser what the server showed, on a first visit too', () => {
    const { variants, sentAlong } = renderOnServer();

    expect(openInBrowser({ sentAlong }).variants).toEqual(variants);
  });

  it('shows the same on the next visit', () => {
    const { variants, cookie } = openInBrowser();

    expect(openInBrowser({ cookie }).variants).toEqual(variants);
    expect(renderOnServer(cookie).variants).toEqual(variants);
  });

  it('starts over when the cookie holds something strange', () => {
    const { cookie } = openInBrowser({ cookie: 'visitor=<script>' });

    expect(cookie).toMatch(/^visitor=[\w-]{36};/);
  });

  /** Enough of them that two visitors never see all the same by chance. */
  const EXPERIMENTS = Array.from({ length: 64 }, (_, index) => `test-${index}`);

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
