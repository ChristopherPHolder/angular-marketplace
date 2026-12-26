import { screen } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { Conversation } from './conversation';

describe(Conversation, () => {
  it('says who is asking', async () => {
    mountTemplate(Conversation, 'checkout', {
      options: { name: 'Till number 3' },
    });

    expect(await screen.findByText('Till number 3')).toBeTruthy();
  });
});
