import { KeptData } from '@marketplace/server/storage';
import { sqliteStorage } from './sqlite-storage';

/** Kept in one file of SQLite, which only Node has. */
export const keptInFile = (file: string) =>
  KeptData.layerOf(() => sqliteStorage(file));
