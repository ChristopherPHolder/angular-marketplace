import { inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  RecordHistoriesFake,
  provideRecordHistoriesFake,
} from '@marketplace/core/activity/testing';
import { RecordEntry } from '@marketplace/core/activity/util';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { RecordHistory } from './record-history';

const LISTING = { entities: 'listings', id: 'demo:1' };
const CHANGED: RecordEntry = {
  id: '1',
  at: '2026-03-08T12:00:00Z',
  kind: 'changed',
  side: 'staff',
  personName: 'Noor Vale',
  isMine: false,
  changes: [
    { field: 'price', from: euros(90), to: euros(75) },
    { field: 'status', from: 'review', to: 'live' },
    { field: 'views', from: 1, to: 2 },
  ],
};

describe(RecordHistory, () => {
  it('writes changes the way people read them', async () => {
    mountHistory([CHANGED]);

    const log = await screen.findByRole('list', { name: 'What happened' });

    expect(log.textContent).toMatch(/Price.*€90.*€75/s);
    expect(log.textContent).toMatch(/Status.*Waiting for us.*Live/s);
    expect(within(log).getAllByRole('listitem')).toHaveLength(2);
  });

  it('keeps a note, and removes it again', async () => {
    const { histories } = mountHistory([]);

    await userEvent.type(await screen.findByRole('textbox'), 'Called twice');
    await userEvent.click(
      screen.getByRole('button', { name: 'Keep the note' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: /^Remove the note/ }),
    );
    expect(histories.entriesOf(LISTING)).toMatchObject([
      { kind: 'noted', text: 'Called twice' },
    ]);

    await userEvent.click(screen.getByRole('button', { name: 'Remove' }));

    await expect.poll(() => histories.entriesOf(LISTING)).toEqual([]);
    await screen.findByText('No notes yet.');
  });

  it('loads again once the record changed', async () => {
    const { histories, seen } = mountHistory([]);
    await screen.findByText('Nothing has happened yet.');

    histories.setEntries(LISTING, [CHANGED]);
    seen.set('live');

    await expect.poll(() => screen.queryByText('Status')).not.toBeNull();
  });

  it('says when it could not be loaded, and tries again', async () => {
    const { histories } = mountHistory([], 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    histories.refuse(undefined);
    await userEvent.click(again);

    await screen.findByText('Nothing has happened yet.');
  });

  function mountHistory(entries: readonly RecordEntry[], refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideRecordHistoriesFake(),
      ],
    });
    const histories = TestBed.inject(RecordHistoriesFake);
    histories.setEntries(LISTING, entries);
    histories.refuse(refusal);
    const seen = signal('review');
    TestBed.createComponent(RecordHistory, {
      bindings: [
        inputBinding('entities', () => LISTING.entities),
        inputBinding('id', () => LISTING.id),
        inputBinding('seen', seen),
        inputBinding('fields', () => ({
          price: 'Price',
          status: {
            label: 'Status',
            options: [
              { value: 'review', label: 'Waiting for us' },
              { value: 'live', label: 'Live' },
            ],
          },
        })),
      ],
    });
    return { histories, seen };
  }
});

function euros(amount: number) {
  return { amount, currency: 'EUR' };
}
