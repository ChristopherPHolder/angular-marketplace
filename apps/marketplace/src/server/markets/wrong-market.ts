import { Schema } from 'effect';

/** The server doesn't start, and says why. */
export class WrongMarket extends Schema.TaggedError<WrongMarket>()(
  'WrongMarket',
  { message: Schema.String },
) {}
