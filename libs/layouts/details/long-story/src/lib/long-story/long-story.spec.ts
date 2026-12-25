import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { LongStory } from './long-story';

describe(LongStory, () => {
  it('goes to a chapter', async () => {
    mountTemplate(LongStory, 'details');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Make it yours' }),
    );

    expect(document.activeElement?.textContent).toBe('the actions');
  });

  it('leaves out the chapters', async () => {
    mountTemplate(LongStory, 'details', { options: { chapters: false } });

    await screen.findByText('the main');

    await expect.poll(() => screen.queryByRole('navigation')).toBeNull();
  });
});
