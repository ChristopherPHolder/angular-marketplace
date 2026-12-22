import { screen } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { Conversation } from './conversation';

describe(Conversation, () => {
  it('places every slot once', async () => {
    mountTemplate(Conversation, 'checkout');

    await expect
      .poll(readPlaced)
      .toEqual(['progress', 'summary', 'trust', 'main']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(Conversation, 'checkout', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('says who is asking', async () => {
    mountTemplate(Conversation, 'checkout', {
      options: { name: 'Till number 3' },
    });

    expect(await screen.findByText('Till number 3')).toBeTruthy();
  });
});
