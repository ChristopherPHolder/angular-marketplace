import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { MarketStore } from '@marketplace/core/configuration/util';
import { provideErrorReporting } from '@marketplace/core/errors/data-access';
import { provideLayouts } from '@marketplace/core/layout/data-access';
import { Conditions, Viewer } from '@marketplace/core/layout/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { DraftPreview } from './draft-preview';

const DRAFT = 'markets/homes/draft';

describe(DraftPreview, () => {
  afterEach(() => vi.restoreAllMocks());

  it('shows what the studio says, in the frame of the studio', async () => {
    const studio = pretendToBeInAFrame();
    const { name, texts } = await openPreview();
    expect(studio.postMessage).toHaveBeenCalledWith(
      { type: 'studio:opened', page: 'homes/page' },
      location.origin,
    );

    say({ name: 'New name', texts: { Buy: 'Take it' } }, studio);

    await expect.poll(name).toBe('New name');
    expect(texts()).toEqual({ Buy: 'Take it', Sell: 'Verkaufen' });
    say({}, studio);
    await expect.poll(name).toBe('Hearth');
  });

  it('draws the page for whoever the studio wants to see it as', async () => {
    const studio = pretendToBeInAFrame();
    await openPreview();
    const conditions = TestBed.inject(Conditions);

    say({}, studio, location.origin, { who: 'company' });

    await expect.poll(() => conditions.hold({ company: true })).toBe(true);
    say({}, studio);
    await expect.poll(() => conditions.hold({ company: true })).toBe(false);
  });

  it('listens to nobody but the studio', async () => {
    const studio = pretendToBeInAFrame();
    const { name } = await openPreview();

    say({ name: 'Another window' }, window);
    say({ name: 'Another website' }, studio, 'https://evil.example');
    await new Promise((done) => setTimeout(done));

    expect(name()).toBe('Hearth');
  });

  it('never moves to another market', async () => {
    const studio = pretendToBeInAFrame();
    const { name } = await openPreview();

    say({ name: 'New name', market: 'other' }, studio);

    await expect.poll(name).toBe('New name');
    expect(TestBed.inject(MarketStore).configuration().market).toBe('homes');
  });

  it('shows the saved draft in a window of its own', async () => {
    const { name } = await openPreview((api) =>
      api.onGet(DRAFT, { changes: { name: 'Saved name' } }),
    );

    await expect.poll(name).toBe('Saved name');
    await expect
      .poll(() => TestBed.inject(Notifications).open()[0]?.text)
      .toContain('This is a draft');
  });

  it('shows the market as it is to everybody else', async () => {
    const { name } = await openPreview((api) => api.fail('GET', DRAFT, 403));

    await expect
      .poll(() => TestBed.inject(Notifications).open()[0]?.tone)
      .toBe('warning');
    expect(name()).toBe('Hearth');
  });

  function pretendToBeInAFrame() {
    const frame = document.createElement('iframe');
    document.body.append(frame);
    const studio = frame.contentWindow as Window;
    vi.spyOn(studio, 'postMessage').mockReturnValue();
    vi.spyOn(window, 'parent', 'get').mockReturnValue(studio);
    return studio;
  }

  function say(
    changes: object,
    source: Window,
    origin = location.origin,
    viewer?: Viewer,
  ) {
    const data = { type: 'studio:show', changes, viewer };
    window.dispatchEvent(new MessageEvent('message', { data, source, origin }));
  }

  async function openPreview(prepare?: (api: ApiClientFake) => void) {
    TestBed.configureTestingModule({
      providers: [
        provideApiClientFake(),
        provideErrorReporting(),
        provideLayouts([]),
        provideWidgetRegistryFake(),
        provideMarket({
          market: 'homes',
          name: 'Hearth',
          texts: { Buy: 'Kaufen', Sell: 'Verkaufen' },
        }),
        provideRouter([
          { path: 'homes', component: Page, data: { page: 'homes/page' } },
        ]),
      ],
    });
    vi.spyOn(console, 'error').mockReturnValue();
    prepare?.(TestBed.inject(ApiClientFake));
    TestBed.inject(DraftPreview).start();
    await RouterTestingHarness.create('/homes');
    const { configuration } = TestBed.inject(MarketStore);
    return {
      name: () => configuration().name,
      texts: () => configuration().texts,
    };
  }

  @Component({ template: '' })
  class Page {}
});
