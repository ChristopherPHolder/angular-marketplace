import {
  MarketConfiguration,
  OptionsOf,
  defineOptions,
  readRules,
  text,
  wholeNumber,
  yesNo,
} from '@marketplace/core/configuration/util';

/** What a market decides about getting in: `"rules": { "account/access": { "rememberDays": 14 } }`. */
export const ACCESS_RULES = defineOptions({
  rememberDays: wholeNumber(
    { standard: 0, min: 0, max: 90 },
    'Days somebody stays signed in who asks for it (0 has no box for it)',
  ),
  termsAt: text('', 'The page with the terms new people agree to'),
  asksForNews: yesNo(false, 'Ask new people whether they want news by e-mail'),
});

export type AccessRules = OptionsOf<typeof ACCESS_RULES>;

export function accessRules(
  configuration: Pick<MarketConfiguration, 'rules'>,
): AccessRules {
  return readRules(configuration, 'account/access', ACCESS_RULES);
}
