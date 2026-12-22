import { screen } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { Timeline } from './timeline';

describe(Timeline, () => {
  it('places every slot once', async () => {
    mountTemplate(Timeline, 'personal');

    await expect
      .poll(readPlaced)
      .toEqual(['header', 'navigation', 'side', 'main']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(Timeline, 'personal', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('leaves out the mark for today', async () => {
    mountTemplate(Timeline, 'personal', { options: { now: false } });

    await screen.findByText('the main');

    await expect.poll(() => screen.queryByText('Today')).toBeNull();
  });
});
