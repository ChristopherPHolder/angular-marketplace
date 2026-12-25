import { screen } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { DashboardGrid } from './dashboard-grid';

describe(DashboardGrid, () => {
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
