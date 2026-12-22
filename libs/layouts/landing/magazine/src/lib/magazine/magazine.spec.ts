import { screen } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { Magazine } from './magazine';

describe(Magazine, () => {
  it('places every slot once', async () => {
    mountTemplate(Magazine, 'landing');

    await expect.poll(readPlaced).toEqual(['hero', 'extra', 'main', 'footer']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(Magazine, 'landing', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('calls the smaller stories what the market calls them', async () => {
    mountTemplate(Magazine, 'landing', {
      options: { extraTitle: 'Fresh from the studio' },
    });

    expect(
      await screen.findByRole('heading', { name: 'Fresh from the studio' }),
    ).toBeTruthy();
  });
});
