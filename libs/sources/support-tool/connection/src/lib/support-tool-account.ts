import {
  PageRequest,
  ProviderPage,
  ProviderRecords,
  ProviderResponse,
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

  protected headersOf(key: string) {
    return { Authorization: `Basic ${btoa(`${key}:x`)}` };
  }

  protected reasonIn({ description }: { description?: string }) {
    return description;
  }

  /** Where the next page is: `<https://…?page=3>; rel="next"`. */
  protected pageIn(
    items: readonly unknown[],
    _request: PageRequest,
    { headers }: ProviderResponse,
  ): ProviderPage<unknown> {
    const link = headers['link'] ?? '';
    const [, address] = /<([^>]+)>;\s*rel="next"/.exec(link) ?? [];
    return { items, next: address?.replace(this.address, '') };
  }

  protected override pauseIn(response: ProviderResponse): number {
    return secondsIn(response, 60);
  }
}
