import {
  Component,
  PLATFORM_ID,
  REQUEST,
  TransferState,
  makeStateKey,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { LayoutRegistry, ScreenSize } from '@marketplace/core/layout/util';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { provideLayouts } from '../registry/provide-layouts';
import { provideScreenSize } from './provide-screen-size';

const GUESS = makeStateKey<string>('screen');

describe(provideScreenSize, () => {
  afterEach(() => vi.unstubAllGlobals());

  it('guesses on the server and tells the browser', () => {
    TestBed.configureTestingModule({
      providers: [
        { provide: PLATFORM_ID, useValue: 'server' },
        {
          provide: REQUEST,
          useValue: new Request('https://shop.example', {
            headers: { 'sec-ch-ua-mobile': '?1' },
          }),
        },
      ],
    });
    const { size } = createScreenSize();

    expect(size.screen()).toBe('phone');
    expect(TestBed.inject(TransferState).get(GUESS, '')).toBe('phone');
  });

  it('starts with the guess and corrects it, once the other frame is there', async () => {
    stubWindow({ isPhone: true });
    const sent = new TransferState();
    sent.set(GUESS, 'desktop');
    TestBed.configureTestingModule({
      providers: [{ provide: TransferState, useValue: sent }],
    });
    const { size, frameWhenSwitched } = createScreenSize();
    expect(size.screen()).toBe('desktop');

    await expect.poll(() => size.screen()).toBe('phone');

    expect(frameWhenSwitched()).toBe(PhoneFrame);
  });

  it('follows a window that changes size', async () => {
    const { resize } = stubWindow({ isPhone: false });
    const { size } = createScreenSize();
    await expect.poll(() => resize({ isPhone: true })).toBe(true);

    await expect.poll(() => size.screen()).toBe('phone');
  });

  function createScreenSize() {
    TestBed.configureTestingModule({
      providers: [
        provideWidgetRegistryFake(),
        { provide: ErrorReporter, useValue: { report: () => undefined } },
        provideLayouts([
          {
            kind: 'frame',
            name: 'app-like',
            load: {
              phone: async () => PhoneFrame,
              desktop: async () => DesktopFrame,
            },
          },
        ]),
        provideScreenSize(),
      ],
    });
    TestBed.inject(MarketStore).use(mergeConfiguration({ frame: 'app-like' }));
    const size = TestBed.inject(ScreenSize);
    const layouts = TestBed.inject(LayoutRegistry);
    return {
      size,
      frameWhenSwitched: () => layouts.find('frame', 'app-like', size.screen()),
    };
  }

  /** jsdom has no `matchMedia`. */
  function stubWindow(size: { isPhone: boolean }) {
    let tell: (() => void) | undefined;
    const media = {
      get matches() {
        return size.isPhone;
      },
      addEventListener: (_: string, listener: () => void) => (tell = listener),
      removeEventListener: () => undefined,
    };
    vi.stubGlobal('matchMedia', () => media);
    return {
      /** Whether anybody noticed. */
      resize: (changed: { isPhone: boolean }) => {
        size.isPhone = changed.isPhone;
        tell?.();
        return tell !== undefined;
      },
    };
  }
});

@Component({ selector: 'core-phone-frame', template: '' })
class PhoneFrame {}

@Component({ selector: 'core-desktop-frame', template: '' })
class DesktopFrame {}
