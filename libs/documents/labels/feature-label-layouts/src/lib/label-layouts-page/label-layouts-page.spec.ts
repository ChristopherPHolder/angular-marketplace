import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideLabelsFakes } from '@marketplace/documents/labels/testing';
import { LabelLayoutsPage } from '../label-layouts-page/label-layouts-page';
import { LabelLayoutsRow } from '../read-label-layouts';

describe(LabelLayoutsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Folder spine' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Shipping' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Folder spine' });

    await userEvent.type(screen.getByRole('searchbox'), 'Shipping');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Folder spine' }))
      .toBeNull();
    expect(screen.getByRole('rowheader', { name: 'Shipping' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Width in mm' }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['Folder spine', 'Shelf', 'Shipping']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Folder spine' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Folder spine' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Folder spine' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'Folder spine' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH = 'markets/wheels/settings/documents/labels/label-layouts';
  const ROWS: readonly LabelLayoutsRow[] = [
    {
      id: 'row-1',
      name: 'Folder spine',
      widthMm: 60,
      heightMm: 190,
      perSheet: 4,
    },
    {
      id: 'row-2',
      name: 'Shipping',
      widthMm: 105,
      heightMm: 148,
      perSheet: 4,
    },
    {
      id: 'row-3',
      name: 'Shelf',
      widthMm: 70,
      heightMm: 35,
      perSheet: 24,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideLabelsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(LabelLayoutsPage);
    return api;
  }
});
