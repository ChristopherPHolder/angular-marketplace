import { screen } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { Timeline } from './timeline';

describe(Timeline, () => {
  it('leaves out the mark for today', async () => {
    mountTemplate(Timeline, 'personal', { options: { now: false } });

    await screen.findByText('the main');

    await expect.poll(() => screen.queryByText('Today')).toBeNull();
  });
});
