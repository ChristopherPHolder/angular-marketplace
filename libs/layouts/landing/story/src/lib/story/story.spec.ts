import { screen } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { Story } from './story';

describe(Story, () => {
  it('places every slot once', async () => {
    mountTemplate(Story, 'landing');

    await expect.poll(readPlaced).toEqual(['hero', 'main', 'extra', 'footer']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(Story, 'landing', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('ends in the color the market chose', async () => {
    mountTemplate(Story, 'landing', { options: { extra: 'tinted' } });

    const host = (await screen.findByText('the extra')).closest(
      'layout-landing-story',
    );

    await expect.poll(() => host?.getAttribute('data-extra')).toBe('tinted');
  });
});
