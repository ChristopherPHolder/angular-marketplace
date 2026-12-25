import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { Dashboard } from './dashboard';

describe(Dashboard, () => {
  it('folds the panel', async () => {
    mountTemplate(Dashboard, 'frame');
    const panel = await screen.findByRole<HTMLDetailsElement>('group');
    await expect.poll(() => panel.open).toBe(true);

    await userEvent.click(screen.getByText('Overview'));

    expect(panel.open).toBe(false);
  });
});
