import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { Kiosk } from './kiosk';

describe(Kiosk, () => {
  it('places every slot once', async () => {
    mountTemplate(Kiosk, 'frame');

    await expect
      .poll(readPlaced)
      .toEqual(['header', 'navigation', 'main', 'aside', 'footer']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(Kiosk, 'frame', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('scrolls most of a page with the large buttons', async () => {
    const scrollBy = vi.fn();
    HTMLElement.prototype.scrollBy = scrollBy;
    onTestFinished(
      () => void Reflect.deleteProperty(HTMLElement.prototype, 'scrollBy'),
    );
    mountTemplate(Kiosk, 'frame');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Scroll down' }),
    );

    expect(scrollBy).toHaveBeenCalledOnce();
  });

  it('leaves out the scroll buttons', async () => {
    mountTemplate(Kiosk, 'frame', { options: { scrollButtons: false } });

    await screen.findByText('the main');

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Scroll down' }))
      .toBeNull();
  });
});
