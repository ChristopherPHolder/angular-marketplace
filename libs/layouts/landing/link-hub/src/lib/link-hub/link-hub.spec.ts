import { screen } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { LinkHub } from './link-hub';

describe(LinkHub, () => {
  it('places every slot once', async () => {
    mountTemplate(LinkHub, 'landing');

    await expect.poll(readPlaced).toEqual(['hero', 'main', 'extra', 'footer']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(LinkHub, 'landing', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('puts the extra part above the links', async () => {
    mountTemplate(LinkHub, 'landing', { options: { extraFirst: true } });

    const host = (await screen.findByText('the extra')).closest(
      'layout-landing-link-hub',
    );

    await expect.poll(() => host?.className).toBe('extra-first');
  });
});
