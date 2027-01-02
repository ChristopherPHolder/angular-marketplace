import { Schema } from 'effect';
import { oneOf, textUpTo } from '@marketplace/server/http';
import { widget } from './layout';
import { label, language, list, ownFont, ownPicture, place } from './parts';

const { Struct, optionalKey } = Schema;

const link = (most: number) => Struct({ label: label(most), path: place });

/** Elsewhere, where people can follow the market. */
const profile = Struct({
  label: label(40),
  address: textUpTo(300).check(Schema.isPattern(/^https:\/\/[^\s"<>]+$/)),
  icon: optionalKey(textUpTo(40)),
});

const percent = (minimum: number, maximum: number) =>
  Schema.Number.check(Schema.isBetween({ minimum, maximum }));

const font = Struct({
  family: textUpTo(60).check(Schema.isPattern(/^[\w -]+$/)),
  file: ownFont,
  weights: optionalKey(
    Schema.String.check(Schema.isPattern(/^[1-9]\d{2,3}( [1-9]\d{2,3})?$/)),
  ),
  standIn: optionalKey(
    Struct({
      size: percent(50, 200),
      boldSize: optionalKey(percent(50, 200)),
      ascent: optionalKey(percent(0, 200)),
      descent: optionalKey(percent(0, 200)),
    }),
  ),
});

const pixels = Schema.Number.check(
  Schema.isBetween({ minimum: 1, maximum: 10000 }),
);

/** Who the market is: its logo, its letters, and what stands above and below every page. */
export const identity = Struct({
  logo: optionalKey(ownPicture),
  logoSize: optionalKey(Struct({ width: pixels, height: pixels })),
  phone: optionalKey(textUpTo(40).check(Schema.isPattern(/^[0-9+() .-]*$/))),
  email: optionalKey(
    textUpTo(200).check(Schema.isPattern(/^[^\s@<>]+@[^\s@<>]+$/)),
  ),
  place: optionalKey(textUpTo(120)),
  profiles: optionalKey(list(profile, 12)),
  header: optionalKey(
    Struct({
      search: optionalKey(Schema.Boolean),
      profiles: optionalKey(Schema.Boolean),
      signUp: optionalKey(Schema.Boolean),
      action: optionalKey(link(40)),
    }),
  ),
  footer: optionalKey(
    Struct({
      text: optionalKey(textUpTo(600)),
      columns: optionalKey(
        list(Struct({ title: label(60), links: list(link(60), 20) }), 6),
      ),
      widgets: optionalKey(list(widget(1), 4)),
    }),
  ),
  tabs: optionalKey(
    list(
      Struct({
        label: label(20),
        path: place,
        icon: textUpTo(40),
        stands: optionalKey(oneOf(['out'])),
      }),
      5,
    ),
  ),
  entrance: optionalKey(
    Struct({
      picture: optionalKey(ownPicture),
      tabs: optionalKey(Schema.Boolean),
    }),
  ),
  languages: optionalKey(list(language, 40)),
  fonts: optionalKey(list(font, 12)),
});
