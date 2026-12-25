import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { FullScreenFeed } from './full-screen-feed';

describe(FullScreenFeed, () => {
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
