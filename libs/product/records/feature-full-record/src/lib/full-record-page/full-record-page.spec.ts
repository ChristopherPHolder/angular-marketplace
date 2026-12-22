import { screen, waitFor } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { DocumentPrinter } from '@marketplace/core/documents/data-access';
import { FileSaver } from '@marketplace/core/reporting/data-access';
import { openOnListing, wordsOfAll } from '@marketplace/product/basics/testing';
import { FullRecordPage } from './full-record-page';

const VAN = {
  listing: { title: 'Old van' },
  says: {
    services: ['2022-05-02 | Oil', '2024-03-09 | New belt'],
    owners: ['Ada | A family of four'],
  },
  fields: {
    services: {
      label: 'Services',
      type: 'table',
      settings: {
        columns: [
          { name: 'day', label: 'Day', type: 'date' },
          { name: 'what', label: 'What' },
        ],
      },
    },
    owners: {
      label: 'Owners',
      type: 'table',
      settings: { columns: [{ label: 'Who' }, { label: 'How' }] },
    },
  },
};

describe(FullRecordPage, () => {
  it('shows every table of a van, and leads back to it', async () => {
    await openOnListing(FullRecordPage, VAN);

    await expect.poll(readTables).toEqual(['Services 2', 'Owners 1']);
    expect(
      screen.getByRole('link', { name: 'Old van' }).getAttribute('href'),
    ).toMatch(/listing\/details\/demo:1$/);
  });

  it('searches all of them, and keeps that in the address', async () => {
    const { address } = await openOnListing(FullRecordPage, VAN);

    await userEvent.type(await screen.findByRole('searchbox'), 'family');

    await expect.poll(readTables).toEqual(['Owners 1']);
    await expect.poll(address).toBe('/page/demo:1?words=family');
  });

  it('opens with the year somebody sent, and can show everything again', async () => {
    await openOnListing(FullRecordPage, { ...VAN, query: '?year=2022' });
    await expect.poll(readTables).toEqual(['Services 1']);

    await userEvent.type(screen.getByRole('searchbox'), 'belt');
    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(readTables).toEqual(['Services 2', 'Owners 1']);
  });

  it('saves the pairings of a wine as a table, and prints the page', async () => {
    const saved: string[][] = [];
    const printed: string[] = [];
    await openOnListing(FullRecordPage, {
      listing: { title: 'Red hill' },
      says: { pairings: ['Hard cheese | 5'] },
      fields: {
        pairings: {
          label: 'Goes with',
          type: 'table',
          settings: {
            columns: [{ label: 'Dish' }, { label: 'Marks', type: 'number' }],
          },
        },
      },
      providers: [
        {
          provide: FileSaver,
          useValue: {
            saveCsv: (name: string, csv: string) => saved.push([name, csv]),
          },
        },
        {
          provide: DocumentPrinter,
          useValue: {
            print: (_: Element, name: string) => printed.push(name),
          },
        },
      ],
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save Goes with as a table' }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'Print' }));

    expect(saved).toEqual([
      ['Red hill – Goes with', 'Dish,Marks\r\nHard cheese,5'],
    ]);
    expect(printed).toEqual(['Red hill']);
    expect(screen.queryByRole('combobox')).toBeNull();
  });

  it('says so when nothing is on record', async () => {
    await openOnListing(FullRecordPage, {});

    await waitFor(() =>
      expect(
        screen.getByText('Nothing is on record for this listing'),
      ).toBeInstanceOf(HTMLElement),
    );
  });

  const readTables = () =>
    wordsOfAll(screen.queryAllByRole('heading', { level: 2 }));
});
