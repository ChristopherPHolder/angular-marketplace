import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ImportField,
  ImportRow,
  importFieldsOf,
} from '@marketplace/selling/editor/util';
import { BIKE } from '@marketplace/selling/editor/testing';
import { ImportRepair } from './import-repair';

const row = (line: number, brakes: string, amount = '240'): ImportRow => ({
  line,
  cells: {
    title: `Bike ${line}`,
    amount,
    'attributes.gears': '7',
    'attributes.brakes': brakes,
  },
});

describe(ImportRepair, () => {
  it('repairs the same wrong word everywhere at once', async () => {
    const rows = mountRepair([row(1, 'disk'), row(2, 'disk'), row(3, 'Rim')]);
    expect(screen.getByText('1 of 3 rows are fine')).toBeInstanceOf(
      HTMLElement,
    );

    await userEvent.selectOptions(
      screen.getByLabelText('Put in instead'),
      'Disc',
    );
    await userEvent.click(screen.getByRole('button', { name: 'Repair' }));

    expect(rows().map(({ cells }) => cells['attributes.brakes'])).toEqual([
      'Disc',
      'Disc',
      'Rim',
    ]);
    expect(await screen.findByText('3 rows are fine')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('leaves out what nobody can repair', async () => {
    const rows = mountRepair([row(1, 'Rim', 'ask me'), row(2, 'Rim')]);

    await userEvent.click(
      screen.getByRole('button', { name: 'Leave out rows with a problem' }),
    );

    expect(rows().map(({ line }) => line)).toEqual([2]);
  });

  function mountRepair(rows: readonly ImportRow[]) {
    const { componentInstance } = TestBed.createComponent(Repair);
    componentInstance.rows.set(rows);
    TestBed.tick();
    return componentInstance.rows;
  }
});

@Component({
  imports: [ImportRepair],
  template: `<selling-import-repair [fields]="fields" [(rows)]="rows" />`,
})
class Repair {
  readonly fields: readonly ImportField[] = importFieldsOf(BIKE);
  readonly rows = signal<readonly ImportRow[]>([]);
}
