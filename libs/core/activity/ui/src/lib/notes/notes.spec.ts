import { inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Note } from '@marketplace/core/activity/util';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Notes } from './notes';

const NOTE: Note = {
  id: '1',
  at: '2026-03-01T09:00:00Z',
  personName: 'Ida Fenwick',
  text: 'Called twice, nobody answered',
  isMine: true,
};

describe(Notes, () => {
  it('keeps what somebody wrote until it is one of the notes', async () => {
    const { notes, written } = mountNotes([]);
    const field = await screen.findByLabelText('A note for your side');

    await userEvent.type(field, ' Prefers mornings ');
    await userEvent.click(
      screen.getByRole('button', { name: 'Keep the note' }),
    );

    expect(written).toHaveBeenCalledExactlyOnceWith('Prefers mornings');
    expect(field).toHaveProperty('value', ' Prefers mornings ');

    notes.set([{ ...NOTE, text: 'Prefers mornings' }]);
    await expect.poll(() => field).toHaveProperty('value', '');
  });

  it('starts with the latest, and removes only one’s own', async () => {
    mountNotes([
      NOTE,
      {
        ...NOTE,
        id: '2',
        at: '2026-03-02T09:00:00Z',
        text: 'Paid',
        isMine: false,
      },
    ]);

    const items = await screen.findAllByRole('listitem');

    expect(items.map((item) => item.querySelector('p')?.textContent)).toEqual([
      'Paid',
      'Called twice, nobody answered',
    ]);
    expect(screen.getAllByRole('button', { name: /^Remove/ })).toHaveLength(1);
  });

  it('asks before it removes a note', async () => {
    const { removed } = mountNotes([NOTE]);

    await userEvent.click(
      await screen.findByRole('button', { name: /^Remove/ }),
    );
    const sure = await screen.findByRole('button', { name: 'Remove' });
    await expect.poll(() => document.activeElement).toBe(sure);
    await userEvent.click(screen.getByRole('button', { name: 'Keep it' }));
    expect(removed).not.toHaveBeenCalled();

    await userEvent.click(
      await screen.findByRole('button', { name: /^Remove/ }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove' }),
    );
    expect(removed).toHaveBeenCalledExactlyOnceWith(NOTE);
  });

  it('only shows them to people who may not write', async () => {
    mountNotes([NOTE], true);

    await screen.findByText('Called twice, nobody answered');

    expect(screen.queryByRole('textbox')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
  });

  function mountNotes(all: readonly Note[], isReadonly = false) {
    const notes = signal(all);
    const written = vi.fn();
    const removed = vi.fn();
    TestBed.createComponent(Notes, {
      bindings: [
        inputBinding('notes', notes),
        inputBinding('readonly', () => isReadonly),
        outputBinding('written', written),
        outputBinding('removed', removed),
      ],
    });
    return { notes, written, removed };
  }
});
