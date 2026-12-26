import { Service, resource, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ListRequest } from '@marketplace/core/api/util';
import {
  AnyThing,
  KindViews,
  describeKind,
} from '@marketplace/core/kinds/util';
import { injectRecords } from './inject-records';
import { RecordSource } from './record-kind';

describe(injectRecords, () => {
  it('knows what they are before they are there, and follows what is asked for', async () => {
    const request = signal<ListRequest>({ pageSize: 1 });
    const feed = TestBed.runInInjectionContext(() =>
      injectRecords(async () => [BOATS, VIEWS] as const, request),
    );
    expect(feed.items()).toBeUndefined();

    await expect.poll(() => feed.items()).toHaveLength(1);
    expect(feed.views()).toBe(VIEWS);
    request.set({ pageSize: 3 });

    await expect.poll(() => feed.items()).toHaveLength(3);
  });

  it('tries again when even the kind did not load', async () => {
    let isOnline = false;
    const feed = TestBed.runInInjectionContext(() =>
      injectRecords(
        async () => {
          if (!isOnline) throw new Error('No connection');
          return [BOATS, VIEWS] as const;
        },
        () => ({ pageSize: 2 }),
      ),
    );
    await expect.poll(() => feed.hasFailed()).toBe(true);

    isOnline = true;
    feed.reload();

    await expect.poll(() => feed.items()).toHaveLength(2);
    expect(feed.hasFailed()).toBe(false);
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
  async change(): Promise<void> {
    throw new Error('Not asked for');
  }
}

const BOATS: RecordSource = { loader: Boats, repository: Boats };
const VIEWS: KindViews<AnyThing> = {
  kind: describeKind<AnyThing>({
    name: 'boat',
    plural: 'boats',
    label: 'Boat',
    labelMany: 'Boats',
    icon: 'tag',
    title: 'id',
    fields: [],
    look: { facts: [] },
    sort: 'id',
    search: [],
  }),
};
