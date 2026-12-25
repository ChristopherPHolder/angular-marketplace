import {
  PageRequest,
  ProviderPage,
  ProviderRecords,
} from '@marketplace/core/sources/util';
import type {
  CommercePlatformInputs,
  CommercePlatformRecords,
} from './commerce-platform-records';

interface Listed {
  readonly data: readonly unknown[];
  readonly page_info: { readonly next_cursor: string | null };
}

/**
 * Hands out fifty at a time and says where to go on. Everything is wrapped in
 * `data`, and it counts how often we ask.
 */
export class CommercePlatformAccount extends ProviderRecords<
  CommercePlatformRecords,
  CommercePlatformInputs
> {
  readonly provider = 'shop system';
  protected readonly address = 'https://shop.invalid/api/v3';
  protected readonly firstPage = 'limit=50&cursor=';

  protected headersOf() {
    return { 'X-Shop-Token': this.reach.key };
  }

  protected reasonIn({ errors }: { errors?: readonly { message: string }[] }) {
    return errors?.[0]?.message;
  }

  protected pageIn(
    answer: Listed,
    { ask }: PageRequest,
  ): ProviderPage<unknown> {
    const { next_cursor: next } = answer.page_info;
    return { items: answer.data, next: next && ask(`limit=50&cursor=${next}`) };
  }

  protected override wrap(input: unknown): unknown {
    return { data: input };
  }

  protected override unwrap(answer: { data: unknown }): unknown {
    return answer.data;
  }
}
