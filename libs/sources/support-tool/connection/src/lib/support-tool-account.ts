import {
  PageRequest,
  ProviderPage,
  ProviderRecords,
  secondsIn,
} from '@marketplace/core/sources/util';
import type {
  SupportToolInputs,
  SupportToolRecords,
} from './support-tool-records';

/**
 * Lists are bare lists: where the next page is stands in the `Link` header, as in many
 * older systems.
 */
export class SupportToolAccount extends ProviderRecords<
  SupportToolRecords,
  SupportToolInputs
> {
  readonly provider = 'support tool';
  protected readonly address = 'https://support.invalid/api/v2';
  protected readonly firstPage = 'per_page=40';

  protected headersOf() {
    return { Authorization: `Basic ${btoa(`${this.reach.key}:x`)}` };
  }

  protected reasonIn({ description }: { description?: string }) {
    return description;
  }

  /** Where the next page is: `<https://…?page=3>; rel="next"`. */
  protected pageIn(
    items: readonly unknown[],
    _request: PageRequest,
    { headers }: Response,
  ): ProviderPage<unknown> {
    const link = headers.get('Link') ?? '';
    const [, address] = /<([^>]+)>;\s*rel="next"/.exec(link) ?? [];
    return { items, next: address?.replace(this.address, '') };
  }

  protected override pauseIn(response: Response): number {
    return secondsIn(response, 60);
  }
}
