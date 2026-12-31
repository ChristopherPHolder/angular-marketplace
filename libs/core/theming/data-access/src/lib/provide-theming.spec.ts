import { ApplicationRef, CSP_NONCE, DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  marketMother,
  provideMarket,
  useMarket,
} from '@marketplace/core/configuration/testing';
import { MarketIdentity } from '@marketplace/core/configuration/util';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { provideTheming } from './provide-theming';

describe(provideTheming, () => {
  it('gives the page the look of the market', async () => {
    const { readVariable } = openMarket({ 'color-primary': '#6b4226' });

    await expect.poll(() => readVariable('--color-primary')).toBe('#6b4226');
  });

  it('leaves nothing of the previous market behind', async () => {
    const { readVariable } = openMarket({ radius: '12px' });
    await expect.poll(() => readVariable('--radius')).toBe('12px');

    useMarket(marketMother.cars({ theme: { 'color-primary': '#b91c1c' } }));
    await expect.poll(() => readVariable('--color-primary')).toBe('#b91c1c');

    useMarket({ theme: { 'color-text': '#000000' } });
    await expect.poll(() => readVariable('--color-text')).toBe('#000000');
    expect(readVariable('--color-primary')).toBe('');
  });

  it('continues with the stylesheet the server sent', async () => {
    const sent = document.createElement('style');
    sent.id = 'market-theme';
    sent.textContent = ':root{--radius:4px}';
    document.head.append(sent);
    const { readVariable } = openMarket({ radius: '12px' });

    await expect.poll(() => readVariable('--radius')).toBe('12px');
    expect(document.querySelectorAll('style#market-theme')).toHaveLength(1);
  });

  it('keeps the look the server sent until the market is there', async () => {
    const sent = document.createElement('style');
    sent.id = 'market-theme';
    sent.textContent = ':root{--radius:4px}';
    document.head.append(sent);

    const { readVariable } = openMarket({});
    await TestBed.inject(ApplicationRef).whenStable();
    expect(readVariable('--radius')).toBe('4px');

    useMarket({ theme: { radius: '12px' } });
    await expect.poll(() => readVariable('--radius')).toBe('12px');
  });

  it('asks for the fonts of the theme with the page, once', async () => {
    const fonts = [{ family: 'Harbour Sans', file: '/fonts/body.woff2' }];
    const { document } = openMarket(
      { 'font-body': '"Harbour Sans", sans-serif' },
      { fonts },
    );
    const getPreloads = () =>
      [...document.head.querySelectorAll('link[rel=preload][as=font]')].map(
        (link) => link.getAttribute('href'),
      );
    onTestFinished(() =>
      document.head
        .querySelectorAll('link[rel=preload]')
        .forEach((link) => link.remove()),
    );

    await expect.poll(getPreloads).toEqual(['/fonts/body.woff2']);

    useMarket({
      theme: { 'font-body': '"Harbour Sans"', radius: '2px' },
      identity: { fonts },
    });
    await expect
      .poll(() =>
        getComputedStyle(document.documentElement).getPropertyValue('--radius'),
      )
      .toBe('2px');
    expect(getPreloads()).toEqual(['/fonts/body.woff2']);
  });

  it('is allowed by a strict content security policy', () => {
    TestBed.configureTestingModule({
      providers: [{ provide: CSP_NONCE, useValue: 'random' }],
    });

    const { getStylesheet } = openMarket({ radius: '12px' });

    expect(getStylesheet()?.getAttribute('nonce')).toBe('random');
  });

  it('tells developers which values were left out', async () => {
    const warn = vi.spyOn(console, 'warn').mockReturnValue();
    onTestFinished(() => warn.mockRestore());

    openMarket({ radius: 'url(//tracker.invalid)' });

    await expect
      .poll(() => warn)
      .toHaveBeenCalledWith("The theme can't use: radius");
  });

  function openMarket(
    theme: Record<string, string>,
    identity?: MarketIdentity,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ theme, identity }),
        provideBrowserStorageFake(),
        provideTheming(),
      ],
    });
    const document = TestBed.inject(DOCUMENT);
    const getStylesheet = () => document.getElementById('market-theme');
    onTestFinished(() => getStylesheet()?.remove());
    return {
      document,
      getStylesheet,
      readVariable: (name: string) =>
        getComputedStyle(document.documentElement).getPropertyValue(name),
    };
  }
});
