import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { FullScreenFeed } from './full-screen-feed';

describe(FullScreenFeed, () => {
  it('places every slot once', async () => {
    mountTemplate(FullScreenFeed, 'results');

    await expect
      .poll(readPlaced)
      .toEqual(['summary', 'filters', 'map', 'footer', 'main']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(FullScreenFeed, 'results', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('goes to the next result with the arrow keys', async () => {
    const scrollBy = vi.fn();
    HTMLElement.prototype.scrollBy = scrollBy;
    onTestFinished(
      () => void Reflect.deleteProperty(HTMLElement.prototype, 'scrollBy'),
    );
    mountTemplate(FullScreenFeed, 'results');
    const results = await screen.findByRole('region', { name: 'Results' });

    results.focus();
    await userEvent.keyboard('{ArrowDown}');

    expect(scrollBy).toHaveBeenCalledOnce();
  });

  it('leaves out the buttons', async () => {
    mountTemplate(FullScreenFeed, 'results', { options: { controls: false } });

    await screen.findByText('the main');

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Next result' }))
      .toBeNull();
  });
});
