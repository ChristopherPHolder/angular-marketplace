import { screen } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { BottomTabs } from './bottom-tabs';

describe(BottomTabs, () => {
  it('places every slot once', async () => {
    mountTemplate(BottomTabs, 'frame');

    await expect
      .poll(readPlaced)
      .toEqual(['navigation', 'header', 'main', 'aside', 'footer']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(BottomTabs, 'frame', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('tucks the tabs away on the way down and brings them back on the way up', async () => {
    mountTemplate(BottomTabs, 'frame', { options: { hideOnScroll: true } });
    const tabs = await screen.findByRole('navigation', { name: 'Main menu' });

    scrollTo(500);
    await expect.poll(() => tabs.className).toBe('tucked');

    scrollTo(300);
    await expect.poll(() => tabs.className).toBe('');
  });

  function scrollTo(scrollY: number) {
    vi.stubGlobal('scrollY', scrollY);
    onTestFinished(() => void vi.unstubAllGlobals());
    window.dispatchEvent(new Event('scroll'));
  }
});
