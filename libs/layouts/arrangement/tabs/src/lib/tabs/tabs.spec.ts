import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountArrangement,
  readVisible,
} from '@marketplace/core/layout/testing';
import { Tabs } from './tabs';

describe(Tabs, () => {
  it('opens one tab at a time and keeps the others in the page', async () => {
    mountArrangement(Tabs, ['details', 'reviews', 'delivery']);
    await expect.poll(readVisible).toEqual(['details']);

    await userEvent.click(screen.getByRole('tab', { name: 'reviews' }));

    await expect.poll(readVisible).toEqual(['reviews']);
    expect(screen.getByRole('tabpanel', { name: 'reviews' })).toBeTruthy();
    const closed = screen.getByText('the details').closest('[hidden]');
    expect(closed?.getAttribute('hidden')).toBe('until-found');
  });

  it.each([
    { dir: 'ltr', next: '{ArrowRight}', previous: '{ArrowLeft}' },
    { dir: 'rtl', next: '{ArrowLeft}', previous: '{ArrowRight}' },
  ])('follows the arrow keys around the ends in $dir', async (keys) => {
    document.body.dir = keys.dir;
    onTestFinished(() => document.body.removeAttribute('dir'));
    mountArrangement(Tabs, ['details', 'reviews', 'delivery']);
    await screen.findAllByRole('tab');

    await userEvent.tab();
    await userEvent.keyboard(keys.previous);
    await expect.poll(readVisible).toEqual(['delivery']);
    await userEvent.keyboard(keys.next + keys.next);

    await expect.poll(readVisible).toEqual(['reviews']);
  });

  it('waits for Enter when the market wants that', async () => {
    mountArrangement(Tabs, ['details', 'reviews'], {
      options: { activate: 'manual', position: 'side' },
    });
    await screen.findAllByRole('tab');

    await userEvent.tab();
    await userEvent.keyboard('{ArrowDown}');
    expect(readVisible()).toEqual(['details']);
    await userEvent.keyboard('{Enter}');

    await expect.poll(readVisible).toEqual(['reviews']);
  });

  it('starts with the first tab a phone has, and skips what it has not', async () => {
    mountArrangement(Tabs, ['map', 'details', 'reviews'], {
      only: { map: 'desktop' },
      screen: 'phone',
    });

    await screen.findByRole('tab', { name: 'details', selected: true });
    expect(screen.getAllByRole('tab')).toHaveLength(2);
    expect(screen.getByRole('tabpanel', { name: 'details' })).toBeTruthy();
    await userEvent.tab();
    await userEvent.keyboard('{ArrowLeft}');

    await screen.findByRole('tab', { name: 'reviews', selected: true });
  });
});
