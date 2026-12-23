import { Service, resource, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ListRequest } from '@marketplace/core/api/util';
import { injectRecords, itemsOf } from './inject-records';
import { RecordData, recordData } from './record-kind';

describe(injectRecords, () => {
  it('waits until it knows how to load them, and follows what is asked for', async () => {
    const data = signal<RecordData | undefined>(undefined);
    const request = signal<ListRequest>({ pageSize: 1 });
    const records = TestBed.runInInjectionContext(() =>
      injectRecords(data, request),
    );
    expect(itemsOf(records())).toBeUndefined();

    data.set(BOATS);
    await expect.poll(() => itemsOf(records())).toHaveLength(1);
    request.set({ pageSize: 3 });

    await expect.poll(() => itemsOf(records())).toHaveLength(3);
  });
});

@Service()
class Boats {
  one(): never {
    throw new Error('Not asked for');
  }
  list(request: () => ListRequest | undefined) {
    return resource({
      params: request,
      loader: async ({ params: { pageSize = 0 } }) => ({
        items: Array.from({ length: pageSize }, (_, id) => ({ id: `${id}` })),
        total: pageSize,
        page: 1,
        pageSize,
      }),
    });
  }
}

const BOATS = recordData({
  loader: Boats,
  repository: Boats,
  label: 'Boat',
  failed: 'We couldn’t load the boats',
  titleOf: ({ id }) => id,
  sort: 'id',
  choices: {},
  columns: [],
});
