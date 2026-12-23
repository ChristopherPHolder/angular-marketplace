import { MarketConfiguration } from './market-configuration';
import { OptionsDeclaration } from './options/define-options';

/**
 * How a domain does business in a market. The domain says what there is to
 * decide with `defineOptions`, and a market only what it does differently:
 *
 * ```ts
 * const { warrantyMonths } = readRules(configuration, 'purchase/contracts', CONTRACT_RULES);
 * ```
 */
export function readRules<T extends object>(
  { rules }: Pick<MarketConfiguration, 'rules'>,
  domain: string,
  { read }: OptionsDeclaration<T>,
): T {
  return read(rules?.[domain] ?? {});
}
