import { Body } from '@marketplace/server/http';

/** Something with an id, whatever kind it is. */
export interface Item extends Body {
  readonly id: string;
}
