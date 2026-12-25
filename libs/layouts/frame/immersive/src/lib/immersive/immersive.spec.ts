import { screen } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { Immersive } from './immersive';

describe(Immersive, () => {
  it('turns a clear header solid once somebody scrolls', async () => {
    mountTemplate(Immersive, 'frame');
    const header = await screen.findByRole('banner');
    expect(header.className).toBe('');

    vi.stubGlobal('scrollY', 200);
    onTestFinished(() => void vi.unstubAllGlobals());
    window.dispatchEvent(new Event('scroll'));

    await expect.poll(() => header.className).toBe('solid');
  });

  it('starts with the extra panel open', async () => {
    mountTemplate(Immersive, 'frame', { options: { asideOpen: true } });

    const panel = await screen.findByRole<HTMLDetailsElement>('group');

    await expect.poll(() => panel.open).toBe(true);
  });
});
