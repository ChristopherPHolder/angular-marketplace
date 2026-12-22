import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LogEntry } from '@marketplace/core/activity/util';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ActivityLog } from './activity-log';

describe(ActivityLog, () => {
  it('starts with the latest', async () => {
    mountLog([
      { id: '1', at: '2026-03-01T09:00:00Z', label: 'Created' },
      { id: '2', at: '2026-03-02T09:00:00Z', label: 'Published' },
    ]);

    const items = await screen.findAllByRole('listitem');

    expect(items.map((item) => item.textContent)).toEqual([
      expect.stringContaining('Published'),
      expect.stringContaining('Created'),
    ]);
  });

  it('says who changed what, from what and to what', async () => {
    mountLog([
      {
        id: '1',
        at: '2026-03-01T09:00:00Z',
        label: 'Price changed',
        personName: 'Ida Fenwick',
        from: '€90',
        to: '€75',
        text: 'It has a scratch',
      },
    ]);

    const [item] = await screen.findAllByRole('listitem');

    expect(item.textContent).toMatch(
      /Price changed.*Ida Fenwick.*Before:\s*€90.*Now:\s*€75.*It has a scratch/s,
    );
  });

  it('shows the rest when somebody wants to see it', async () => {
    mountLog(
      Array.from({ length: 9 }, (_, day) => ({
        id: `${day}`,
        at: `2026-03-0${day + 1}T09:00:00Z`,
        label: `Day ${day + 1}`,
      })),
    );
    expect(await screen.findAllByRole('listitem')).toHaveLength(6);

    await userEvent.click(screen.getByRole('button', { name: 'Show all 9' }));

    await expect.poll(() => screen.getAllByRole('listitem')).toHaveLength(9);
    expect(screen.queryByRole('button')).toBeNull();
  });

  function mountLog(entries: readonly LogEntry[]) {
    TestBed.createComponent(ActivityLog, {
      bindings: [inputBinding('entries', () => entries)],
    });
  }
});
