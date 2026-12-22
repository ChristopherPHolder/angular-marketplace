import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { TextTableWidget } from '../text-table-widget/text-table-widget';

describe(TextTableWidget, () => {
  it('names the columns of every row', async () => {
    mountTextTable({
      options: {
        columns: ['Size', 'Chest', 'Length'],
        rows: ['S | 90 cm | 68 cm'],
      },
    });

    expect(await screen.findByRole('rowheader', { name: 'S' })).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.getByRole('cell', { name: '68 cm' }).dataset['label']).toBe(
      'Length',
    );
  });

  it('says what matters', async () => {
    mountTextTable();

    expect(
      (await screen.findAllByText('Behind the heart in the menu')).length,
    ).toBeGreaterThan(0);
  });

  function mountTextTable(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(TextTableWidget);
  }
});
