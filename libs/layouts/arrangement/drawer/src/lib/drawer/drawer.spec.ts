import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { mountArrangement } from '@marketplace/core/layout/testing';
import { Drawer } from './drawer';

describe(Drawer, () => {
  it('opens with its widgets, and gives the focus back on Escape', async () => {
    mountArrangement(Drawer, ['filters', 'sorting']);
    const trigger = await screen.findByRole('button', { name: 'filters' });
    expect(screen.queryByRole('dialog')).toBeNull();

    await userEvent.click(trigger);
    const drawer = await screen.findByRole('dialog', { name: 'filters' });
    expect(drawer.contains(screen.getByText('the filters'))).toBe(true);
    expect(drawer.contains(screen.getByText('the sorting'))).toBe(true);
    await expect.poll(() => drawer.contains(document.activeElement)).toBe(true);
    await userEvent.keyboard('{Escape}');

    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('has its widgets in the page before it opens, and after', async () => {
    mountArrangement(Drawer, ['filters'], { options: { label: 'Refine' } });
    const filters = await screen.findByText('the filters');

    await userEvent.click(screen.getByRole('button', { name: 'Refine' }));
    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByText('the filters')).toBe(filters);
  });
});
