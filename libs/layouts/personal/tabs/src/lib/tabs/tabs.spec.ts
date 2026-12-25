import { screen } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { Tabs } from './tabs';

describe(Tabs, () => {
  it('moves the tabs close to the thumb', async () => {
    mountTemplate(Tabs, 'personal', { options: { tabsAt: 'bottom' } });

    const host = (
      await screen.findByRole('navigation', { name: 'Your account' })
    ).closest<HTMLElement>('layout-personal-tabs');

    await expect.poll(() => host?.dataset['tabsAt']).toBe('bottom');
  });
});
