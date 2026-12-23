import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { FileSaver } from '@marketplace/core/documents/data-access';
import { DataDownload } from './data-download';

const RECORDS = 'markets/wheels/areas/account/privacy/records';

describe(DataDownload, () => {
  it('puts everything into one file for other programs', async () => {
    const { download, saved } = createDownload();

    await download.start(['order', 'address'], 'json');

    expect(download.done()).toBe(2);
    expect(saved.map(({ name }) => name)).toEqual(['my-data.json']);
    expect(JSON.parse(saved[0].content)).toEqual({
      order: [{ id: 'demo:1' }],
      address: [{ id: 'demo:7', city: 'Port Alder' }],
    });
  });

  it('makes a table for each kind', async () => {
    const { download, saved } = createDownload();

    await download.start(['order', 'address'], 'csv');

    expect(saved).toEqual([
      { name: 'my-data-order.csv', content: 'id\r\ndemo:1' },
      {
        name: 'my-data-address.csv',
        content: 'id,city\r\ndemo:7,Port Alder',
      },
    ]);
  });

  it('hands over nothing when a part of it is missing', async () => {
    const { download, saved } = createDownload();

    await expect(download.start(['order', 'bid'], 'json')).rejects.toThrow();

    expect(saved).toEqual([]);
  });

  function createDownload() {
    const saved: { name: string; content: string }[] = [];
    TestBed.configureTestingModule({
      providers: [
        DataDownload,
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        {
          provide: FileSaver,
          useValue: {
            save: (name: string, content: string) =>
              saved.push({ name, content }),
            saveCsv: (name: string, content: string) =>
              saved.push({ name: `${name}.csv`, content }),
          },
        },
      ],
    });
    TestBed.inject(ApiClientFake)
      .onGet(`${RECORDS}/order`, [{ id: 'demo:1' }])
      .onGet(`${RECORDS}/address`, [{ id: 'demo:7', city: 'Port Alder' }]);
    return { saved, download: TestBed.inject(DataDownload) };
  }
});
