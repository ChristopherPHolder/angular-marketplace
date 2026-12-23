import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideDuplicatesFakes } from '@marketplace/product-data/duplicates/testing';
import { PossibleDuplicatesPage } from '../possible-duplicates-page/possible-duplicates-page';
import { PossibleDuplicatesRow } from '../read-possible-duplicates';

describe(PossibleDuplicatesPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Comet 3' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Harbour lamp' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Comet 3' });

    await userEvent.type(screen.getByRole('searchbox'), 'Harbour lamp');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Comet 3' }))
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Harbour lamp' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(await screen.findByRole('button', { name: 'Match' }));

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['Fennel field kit', 'Harbour lamp', 'Comet 3']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Comet 3' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Comet 3' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Comet 3' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: 'Comet 3' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Comet 3: Same barcode' }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([
        { body: { rows: [{ id: 'row-1', sameBarcode: false }, {}, {}] } },
      ]);
  });

  const PATH =
    'markets/wheels/settings/product-data/duplicates/possible-duplicates';
  const ROWS: readonly PossibleDuplicatesRow[] = [
    {
      id: 'row-1',
      item: 'Comet 3',
      looksLike: 'Comet III',
      sameBarcode: true,
      match: 96,
    },
    {
      id: 'row-2',
      item: 'Harbour lamp',
      looksLike: 'Lamp Harbour',
      sameBarcode: false,
      match: 81,
    },
    {
      id: 'row-3',
      item: 'Fennel field kit',
      looksLike: 'Fennel kit',
      sameBarcode: false,
      match: 64,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideDuplicatesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(PossibleDuplicatesPage);
    return api;
  }
});
