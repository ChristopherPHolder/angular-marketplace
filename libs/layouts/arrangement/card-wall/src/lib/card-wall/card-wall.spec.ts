import {
  mountArrangement,
  readVisible,
} from '@marketplace/core/layout/testing';
import { CardWall } from './card-wall';

describe(CardWall, () => {
  it('keeps the order of the market, so what is about people comes first', async () => {
    mountArrangement(CardWall, ['seen before', 'buy again', 'the newest']);

    await expect
      .poll(readVisible)
      .toEqual(['seen before', 'buy again', 'the newest']);
  });
});
