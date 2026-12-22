/** A shop system: products, people and orders, prices in cents. */
export default {
  name: 'commerce-platform',
  what: 'the shop system',
  about: 'The shop system a client already sells with.',
  ownWorld: true,
  style: { names: 'snake', words: 'upper', money: 'cents', date: 'iso', picture: 'image', attributes: 'specs', coordinates: 'point' },
  dialect: {
    about: 'Hands out fifty at a time and says where to go on. Everything is wrapped in\n * `data`, and it counts how often we ask.',
    address: 'https://shop.invalid/api/v3',
    headers: "'X-Shop-Token': this.reach.key",
    sentHeaders: "{ 'x-shop-token': 'secret' }",
    pageSize: 50,
    all: `const found: RECORD[] = [];
    let cursor: string | null = '';
    while (cursor !== null) {
      const response = await this.send('GET', \`\${this.path(resource)}?limit=50&cursor=\${cursor}\`);
      const answer = (await response.json()) as {
        data: readonly RECORD[];
        page_info: { next_cursor: string | null };
      };
      found.push(...answer.data);
      cursor = answer.page_info.next_cursor;
    }
    return found;`,
    oneType: '{ data: T }',
    onePath: '.data',
    wrap: '{ data: input }',
    waitFor: "Number(response.headers.get('Retry-After') ?? 1) * 1000",
    busyHeaders: "{ 'Retry-After': '2' }",
    waited: '2000',
    problemType: '{ errors?: readonly { message: string }[] }',
    problem: 'answer.errors?.[0]?.message',
    allowed: "request.headers.get('X-Shop-Token') === DEMO_KEY",
    refusal: '{ errors: [{ code: status, message }] }',
    page: `const start = Number(url.searchParams.get('cursor') || 0);
  const end = start + Number(url.searchParams.get('limit') ?? 50);
  return Response.json({
    data: rows.slice(start, end),
    page_info: { next_cursor: end < rows.length ? String(end) : null },
  });`,
    wrapOne: '{ data: row }',
    unwrap: '(body as { data: unknown }).data',
    emptyPage: 'Response.json({ data: [], page_info: { next_cursor: null } })',
  },
  resources: [
    {
      entity: 'listing', path: 'products', record: 'Product', prefix: 'prod_', about: 'Something in the shop.', big: true,
      renames: { type: 'product_type', title: 'name', description: 'body', price: 'unit_price', previousPrice: 'compare_at_price', per: 'price_unit', saleMode: 'channel', sellerId: 'vendor_id', sellerName: 'vendor_name', attributes: 'specs', pictures: 'images', quantity: 'stock', publishedAt: 'published_at', rating: 'review_score', reviews: 'review_count' },
      values: { status: { draft: 'DRAFT', review: 'PENDING', live: 'ACTIVE', reserved: 'ON_HOLD', paused: 'UNLISTED', sold: 'SOLD_OUT', expired: 'ENDED', rejected: 'DECLINED' } },
      unknown: { views: '0', favorites: '0', bids: '0', sponsored: 'false' },
      over: 'world.listings', item: 'listing', idOf: '`prod_${index + 1}`',
      weights: { status: { live: 20, sold: 2, paused: 1, draft: 1 } },
      seed: { type: 'listing.type', title: 'listing.title', description: 'listing.description', price: 'listing.price', previousPrice: 'chance.happens(0.2) ? money(Math.ceil(listing.price.amount * 1.15)) : undefined', per: "PRICE_UNITS[listing.per]", saleMode: "listing.saleMode.replaceAll('-', '_').toUpperCase()", sellerId: 'listing.sellerId', categoryId: 'listing.categoryId', attributes: 'listing.attributes', pictures: 'listing.pictures', videoAddress: 'undefined as string | undefined', location: '{ city: listing.city.name, country: listing.city.country, coordinates: listing.city.coordinates }', rating: 'chance.happens(0.6) ? chance.between(34, 50) / 10 : undefined', quantity: 'chance.between(0, 40)', endsAt: 'undefined as string | undefined', publishedAt: 'listing.publishedAt' },
      constants: `const PRICE_UNITS = { once: 'ONCE', hour: 'HOUR', night: 'NIGHT', week: 'WEEK', month: 'MONTH', kilogram: 'KILOGRAM' };`,
      fresh: { publishedAt: 'at(0)' },
    },
    {
      entity: 'category', path: 'collections', record: 'ShopCollection', prefix: 'col_', about: 'A shelf of the shop.',
      renames: { name: 'title', path: 'handle', parentId: 'parent_id', types: 'product_types', position: 'sort_order', listings: 'products_count', picture: 'image' },
      unknown: { marketId: "'demo:1'", marketName: "''" },
      over: 'world.categories', item: 'category', idOf: '`col_${index + 1}`', weights: { status: { visible: 9, hidden: 1 } },
      seed: { name: 'category.name', path: 'category.path', parentId: 'category.parentId', types: '[category.type]', position: 'index + 1', listings: 'world.listings.filter(({ categoryId }) => categoryId === category.id).length', featured: 'index < 3' },
    },
    {
      entity: 'collection', path: 'lookbooks', record: 'Lookbook', prefix: 'look_', about: 'Products somebody put together.',
      renames: { name: 'title', cover: 'image', listingIds: 'product_ids', updatedAt: 'updated_at', kind: 'source' },
      over: '24', idOf: '`look_${index + 1}`', weights: { status: { published: 6, draft: 1 } },
      seed: { name: "`${THEMES[index % THEMES.length]}${index < THEMES.length ? '' : ` ${Math.ceil((index + 1) / THEMES.length)}`}`", listingIds: 'chance.some(world.listings, 6).map(({ id }) => ownNumber(id)).map((number) => `prod_${number}`)' },
      constants: `const THEMES = ['Shop favourites', 'New this week', 'Under the counter', 'Ready to give', 'Last pieces', 'Made nearby'];`,
    },
    {
      entity: 'media-asset', path: 'files', record: 'ShopFile', prefix: 'file_', about: 'A picture in the shop’s library.', cannot: ['change'],
      renames: { name: 'filename', picture: 'preview', address: 'url', bytes: 'size', ownerId: 'uploaded_by', ownerName: 'uploaded_by_name', uploadedAt: 'created_at', kind: 'content_type' },
      over: 'world.listings.slice(0, 80)', item: 'listing', idOf: '`file_${index + 1}`', weights: { status: { ready: 9, processing: 1 }, kind: { image: 1 } },
      seed: { name: '`product-${index + 1}.svg`', picture: 'listing.pictures[0]', address: 'listing.pictures[0].src', alt: 'listing.title', bytes: 'listing.pictures[0].src.length', seconds: 'undefined as number | undefined', ownerId: "'demo:3'" },
      fresh: { address: "''" },
    },
    {
      entity: 'order', path: 'orders', record: 'ShopOrder', prefix: 'ord_', about: 'Somebody bought something in the shop.', cannot: ['remove'], big: true,
      renames: { number: 'name', buyerId: 'customer_id', buyerName: 'customer_name', sellerId: 'vendor_id', sellerName: 'vendor_name', lines: 'line_items', delivery: 'shipping', tax: 'tax_included', placedAt: 'created_at', expectedAt: 'estimated_delivery_at', addressId: 'shipping_address_ref', addressName: 'shipping_address', 'lines.listingId': 'product_id', 'lines.listingName': 'title', 'lines.price': 'unit_price', 'lines.picture': 'image', deliveryMode: 'fulfillment', status: 'fulfillment_status' },
      values: { status: { placed: 'OPEN', paid: 'PAID', preparing: 'IN_PROGRESS', ready: 'READY_FOR_PICKUP', shipped: 'IN_TRANSIT', delivered: 'FULFILLED', returned: 'RETURNED', cancelled: 'CANCELLED' } },
      over: 'world.orders', item: 'order', idOf: '`ord_${index + 1}`',
      seed: { status: 'STATUS[order.status]', number: '`#${1_000 + index}`', buyerId: 'order.buyerId', sellerId: 'order.sellerId', lines: 'order.lines.map(({ listing, quantity }) => ({ listingId: `prod_${ownNumber(listing.id)}`, listingName: listing.title, quantity, price: listing.price, picture: listing.pictures[0] as Picture | undefined }))', subtotal: 'order.subtotal', delivery: 'order.delivery', tax: 'order.tax', total: 'order.total', addressId: 'order.addressId', placedAt: 'order.placedAt', note: 'undefined as string | undefined', expectedAt: "order.status === 'shipped' ? at(chance.between(1, 6)) : undefined" },
      weights: { deliveryMode: { parcel: 6, pickup: 1 } },
      constants: `const STATUS = { placed: 'OPEN', paid: 'PAID', preparing: 'IN_PROGRESS', ready: 'READY_FOR_PICKUP', shipped: 'IN_TRANSIT', delivered: 'FULFILLED', returned: 'RETURNED', cancelled: 'CANCELLED' };`,
      types: [`import type { Picture } from '@marketplace/core/media/util';`],
      freshBefore: `const sum = input.line_items.reduce((all, { unit_price, quantity }) => all + (unit_price.amount_cents * quantity) / 100, 0);`,
      fresh: { number: "`#${999 + Number(numberIn(id))}`", subtotal: 'money(sum)', total: 'money(sum)', tax: 'money(sum / 6)' },
    },
    {
      entity: 'promotion', path: 'discounts', record: 'Discount', prefix: 'disc_', about: 'Something off, with or without a code.',
      renames: { name: 'title', sellerId: 'vendor_id', sellerName: 'vendor_name', kind: 'type', percentage: 'percent_off', amount: 'amount_off', minimum: 'minimum_purchase', used: 'usage_count', limit: 'usage_limit' },
      over: '20', idOf: '`disc_${index + 1}`', weights: { status: { active: 5, planned: 1, ended: 2 } },
      seed: { name: "`${chance.pick(['Welcome', 'Clear out', 'Second one', 'Weekend'])} ${index + 1}`", sellerId: 'world.sellers[index % 3 ? 0 : index].id' },
    },
    {
      entity: 'user', path: 'customers', record: 'Customer', prefix: 'cus_', about: 'Somebody with an account in the shop.', cannot: ['remove'],
      renames: { name: 'full_name', picture: 'avatar', language: 'locale', about: 'note', verified: 'verified_email', purchases: 'orders_count', joinedAt: 'created_at', lastSeenAt: 'last_login_at' },
      over: 'world.people', item: 'person', idOf: '`cus_${index + 1}`', weights: { status: { active: 9, invited: 1 } },
      seed: { name: 'person.name', email: 'person.email', city: 'person.city.name', role: 'person.role.toUpperCase()', about: 'undefined as string | undefined' },
    },
  ],
};
