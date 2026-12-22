import {
  ResourceRef,
  Service,
  computed,
  inject,
  resource,
} from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import {
  BreakdownPart,
  DateRange,
  MetricReport,
} from '@marketplace/core/reporting/util';

/**
 * What to look at, and of whom: `{ listing: 'demo:4' }`. `module` is the part
 * of the business that asks, whose permission decides about the answer, and
 * `against` what to compare with. Without a module, sellers get their own numbers.
 */
export type ReportScope = Readonly<Record<string, string>>;

interface Asked {
  readonly path: string;
  readonly query: Readonly<Record<string, string>>;
}

/** The numbers behind reports. Call these where `inject()` works. */
@Service()
export class Reports {
  private readonly api = inject(ApiClient);

  /** One number over a period, such as `views`. Follows the range and the scope. */
  metric(
    metric: string,
    range: () => DateRange,
    scope: ReportScope | (() => ReportScope) = {},
  ): ResourceRef<MetricReport | undefined> {
    return this.load(() => ask(`reports/${metric}`, range(), scope));
  }

  /**
   * The same number in parts, such as `views` by `country`. Loads nothing while
   * there is no question.
   */
  breakdown(
    metric: string | (() => string),
    by: string | (() => string | undefined),
    range: () => DateRange,
    scope: ReportScope | (() => ReportScope) = {},
  ): ResourceRef<readonly BreakdownPart[] | undefined> {
    return this.load(() => {
      const part = valueOf(by);
      const path = `reports/${valueOf(metric)}/by/${part}`;
      return part ? ask(path, range(), scope) : undefined;
    });
  }

  private load<T>(asked: () => Asked | undefined): ResourceRef<T | undefined> {
    // The same question again needs no other answer.
    const params = computed(asked, { equal: isSame });
    const first = params();
    return resource<T, Asked | undefined>({
      // So the browser finds what the server loaded.
      id: first && `${first.path}:${Object.entries(first.query).join(':')}`,
      params,
      loader: ({ params: { path, query } }) => this.api.get<T>(path, query),
    });
  }
}

const isSame = (a: Asked | undefined, b: Asked | undefined) =>
  JSON.stringify(a) === JSON.stringify(b);

function ask(
  path: string,
  { from, to }: DateRange,
  scope: ReportScope | (() => ReportScope),
): Asked {
  return { path, query: { from, to, ...valueOf(scope) } };
}

function valueOf<T extends string | ReportScope | undefined>(
  value: T | (() => T),
): T {
  return typeof value === 'function' ? value() : value;
}
