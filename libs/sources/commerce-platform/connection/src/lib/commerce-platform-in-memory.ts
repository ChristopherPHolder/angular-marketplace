import {
  Asked,
  DEMO_KEY,
  Row,
  StandIn,
} from '@marketplace/sources/made-up/stand-in';
import { firstProducts, newProduct } from './products';
import { firstCollections, newShopCollection } from './collections';
import { firstLookbooks, newLookbook } from './lookbooks';
import { firstFiles, newShopFile } from './files';
import { firstOrders, newShopOrder } from './orders';
import { firstDiscounts, newDiscount } from './discounts';
import { firstCustomers, newCustomer } from './customers';

/**
 * Stands in for the shop system as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class CommercePlatformInMemory extends StandIn {
  protected readonly provider = 'commerce-platform';
  protected readonly start = '/api/v3/';
  protected override readonly hasOwnGoods = true;
  protected readonly kinds = {
    products: {
      prefix: 'prod_',
      first: firstProducts,
      fresh: newProduct,
    },
    collections: {
      prefix: 'col_',
      first: firstCollections,
      fresh: newShopCollection,
    },
    lookbooks: {
      prefix: 'look_',
      first: firstLookbooks,
      fresh: newLookbook,
    },
    files: {
      prefix: 'file_',
      first: firstFiles,
      fresh: newShopFile,
    },
    orders: {
      prefix: 'ord_',
      first: firstOrders,
      fresh: newShopOrder,
    },
    discounts: {
      prefix: 'disc_',
      first: firstDiscounts,
      fresh: newDiscount,
    },
    customers: {
      prefix: 'cus_',
      first: firstCustomers,
      fresh: newCustomer,
    },
  };

  protected isKnown({ request }: Asked) {
    return request.headers.get('X-Shop-Token') === DEMO_KEY;
  }

  protected override page(rows: readonly Row[], url: URL): Response {
    const start = Number(url.searchParams.get('cursor') || 0);
    const end = start + Number(url.searchParams.get('limit') ?? 50);
    return Response.json({
      data: rows.slice(start, end),
      page_info: { next_cursor: end < rows.length ? String(end) : null },
    });
  }

  protected refuse(status: number, message: string): Response {
    return Response.json({ errors: [{ code: status, message }] }, { status });
  }

  protected override wrap(row: Row): unknown {
    return { data: row };
  }

  protected override unwrap(body: { data: unknown }): unknown {
    return body.data;
  }
}
