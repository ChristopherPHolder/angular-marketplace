import { screen } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { Tabs } from './tabs';

describe(Tabs, () => {
  it('places every slot once', async () => {
    mountTemplate(Tabs, 'personal');

    await expect
      .poll(readPlaced)
      .toEqual(['header', 'navigation', 'main', 'side']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(Tabs, 'personal', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('moves the tabs close to the thumb', async () => {
    mountTemplate(Tabs, 'personal', { options: { tabsAt: 'bottom' } });

    const host = (
      await screen.findByRole('navigation', { name: 'Your account' })
    ).closest<HTMLElement>('layout-personal-tabs');

    await expect.poll(() => host?.dataset['tabsAt']).toBe('bottom');
  });
});
