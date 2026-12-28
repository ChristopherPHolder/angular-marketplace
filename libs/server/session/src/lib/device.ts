import { Device as KnownDevice } from '@marketplace/core/authentication/util';

export type Device = Pick<KnownDevice, 'browser' | 'system' | 'kind'>;

/** What a browser runs on. An agent has none. */
export type Screen = Exclude<Device['kind'], 'agent'>;

/** The first that fits: most browsers also say they are one of the others. */
const BROWSERS: readonly (readonly [RegExp, string])[] = [
  [/Edg(A|iOS)?\//, 'Edge'],
  [/OPR\//, 'Opera'],
  [/SamsungBrowser\//, 'Samsung Internet'],
  [/Firefox\/|FxiOS\//, 'Firefox'],
  [/Chrome\/|CriOS\//, 'Chrome'],
  [/Safari\//, 'Safari'],
];
const SYSTEMS: readonly (readonly [RegExp, string, Screen])[] = [
  [/iPhone/, 'iPhone', 'phone'],
  [/iPad/, 'iPad', 'tablet'],
  [/Android.*Mobile/, 'Android', 'phone'],
  [/Android/, 'Android', 'tablet'],
  [/Windows/, 'Windows', 'computer'],
  [/Mac OS X/, 'Mac', 'computer'],
  [/CrOS/, 'ChromeOS', 'computer'],
  [/Linux/, 'Linux', 'computer'],
];

/**
 * Enough for somebody to recognize their own phone in a list. Browsers may say
 * what they like here, so nothing else may depend on it.
 */
export function readDevice(userAgent = ''): Device & { readonly kind: Screen } {
  const [, browser = ''] = BROWSERS.find(([is]) => is.test(userAgent)) ?? [];
  const [, system = '', kind = 'computer'] =
    SYSTEMS.find(([is]) => is.test(userAgent)) ?? [];
  return { browser, system, kind };
}
