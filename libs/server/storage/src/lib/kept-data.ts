import { Context, Effect, Layer } from 'effect';
import { Storage, memoryStorage } from '@marketplace/toolkit/storage';
import { sqliteStorage } from './sqlite-storage';

/**
 * What outlives a restart. SQLite in Node answers at once, so reading and
 * writing are plain calls: whoever makes them does it inside an effect. Every
 * write is on disk before the answer goes out.
 */
export class KeptData extends Context.Service<KeptData, Storage>()(
  'marketplace/server/storage/KeptData',
) {
  /** Closed once nobody uses it any more. */
  static readonly layerOf = (open: () => Storage) =>
    Layer.effect(
      KeptData,
      Effect.acquireRelease(Effect.sync(open), (storage) =>
        Effect.sync(() => storage.close()),
      ),
    );

  static readonly layerMemory = KeptData.layerOf(memoryStorage);

  static readonly layerFile = (file: string) =>
    KeptData.layerOf(() => sqliteStorage(file));
}
