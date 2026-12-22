import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { TextTableOptions } from '../text-table-options';
import { TextTableSettings } from '../text-table-settings/text-table-settings';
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

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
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

  function mountSettings(options: Partial<TextTableOptions>) {
    const optionsChange = vi.fn<(options: Partial<TextTableOptions>) => void>();
    TestBed.createComponent(TextTableSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
