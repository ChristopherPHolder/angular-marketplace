import { screen } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { EndlessFeed } from './endless-feed';

describe(EndlessFeed, () => {
  it('places every slot once', async () => {
    mountTemplate(EndlessFeed, 'landing');

    await expect.poll(readPlaced).toEqual(['hero', 'extra', 'main', 'footer']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(EndlessFeed, 'landing', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('offers the way back up once somebody is far down', async () => {
    mountTemplate(EndlessFeed, 'landing');
    await screen.findByText('the main');
    expect(
      screen.queryByRole('button', { name: 'Back to the top' }),
    ).toBeNull();

    vi.stubGlobal('scrollY', 5000);
    onTestFinished(() => void vi.unstubAllGlobals());
    window.dispatchEvent(new Event('scroll'));

    expect(
      await screen.findByRole('button', { name: 'Back to the top' }),
    ).toBeTruthy();
  });
});
