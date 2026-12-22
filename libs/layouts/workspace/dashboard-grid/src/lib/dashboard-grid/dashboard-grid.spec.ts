import { screen } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { DashboardGrid } from './dashboard-grid';

describe(DashboardGrid, () => {
  it('places every slot once', async () => {
    mountTemplate(DashboardGrid, 'workspace');

    await expect
      .poll(readPlaced)
      .toEqual(['toolbar', 'navigation', 'main', 'detail']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(DashboardGrid, 'workspace', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('puts the details above the figures on phones', async () => {
    mountTemplate(DashboardGrid, 'workspace', {
      options: { detailFirst: true },
    });

    const host = (
      await screen.findByRole('complementary', { name: 'Details' })
    ).closest('layout-workspace-dashboard-grid');

    await expect.poll(() => host?.className).toBe('detail-first');
  });
});
