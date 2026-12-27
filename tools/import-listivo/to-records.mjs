import {
  decode,
  openNumberIn,
  toNumber,
  toText,
  unwrap,
  withoutContacts,
} from './words.mjs';

const DAY = 86_400_000;
/** In Spanish, as the site says how long somebody is a member. */
const SPANS = { día: 1, semana: 7, mes: 30.4, año: 365.25 };

/**
 * What the site shows, in the words of this app.
 * @param plan which of the site's fields means what
 */
export function toRecords(plan, site, now = new Date()) {
  const pictures = new Map();
  /** Remembers to fetch it, and says where it will be. */
  const picture = (address, alt, size) => {
    const { pathname } = new URL(address);
    const name = pathname
      .replace(/^\/wp-content\/uploads\//, '')
      // No server finds a file whose own name is `%E2%80%AF`.
      .replace(/(%[\dA-F]{2})+/gi, '-');
    const { width, height } = size;
    const [, stem, end] = /^(.*?)(?:-scaled)?(\.\w+)$/.exec(address) ?? [];
    const sized = `${stem}-${width}x${height}${end}`;
    pictures.set(name, size.isOriginal ? [address] : [sized, address]);
    return { src: `${plan.filesAt}/${name}`, alt, width, height };
  };
  const [width, height] = plan.photoSize;
  const people = new Map(site.authors.map((one) => [one.id, one]));
  const sellers = new Map();

  const sellerOf = (listing, page) => {
    const known = sellers.get(listing.author);
    if (known) return known;
    const { name, slug } = people.get(listing.author);
    const group = Object.keys(plan.groups).find((one) =>
      plan.groups[one].includes(slug),
    );
    const isFirst = slug === plan.signInAs;
    const about = /Tipo de cuenta:\s*(?:<[^>]+>\s*)*([^<]+)/.exec(page)?.[1];
    const avatar =
      avatarIn(page, slug) ?? avatarIn(site.profiles, slug) ?? undefined;
    const title = decode(name);
    const seller = {
      // The first one belongs to whoever tries the demo as a seller.
      id: isFirst ? 'demo:1' : `demo:${listing.author}`,
      userId: isFirst ? 'demo:2' : `demo:${1000 + listing.author}`,
      name: title,
      slug,
      kind: about?.trim() === 'Empresarial' ? 'professional' : 'private',
      status: 'active',
      logo:
        avatar &&
        picture(avatar, title, { width: 400, height: 400, isOriginal: true }),
      specialties: group ? [group] : [],
      city: '',
      rating: 0,
      reviews: 0,
      sales: 0,
      answersWithin: 24,
      verified: false,
      joinedAt: memberSince(page, now),
      // Nobody has the other number. The real one stays on the site.
      contactPhone:
        (plan.withPhoneNumbers && openNumberIn(page)) ||
        `+${plan.callingCode} 000 000 ${String(1000 + sellers.size)}`,
      contactByChat: page.includes('Contactar por WhatsApp'),
    };
    sellers.set(listing.author, seller);
    return seller;
  };

  const listings = site.listings.map((listing) => {
    const first = (field) => {
      const [value] = [listing[field] ?? []].flat();
      return typeof value === 'string'
        ? decode(value).trim() || undefined
        : undefined;
    };
    const page = site.pages.get(listing.link) ?? '';
    const type = plan.types[first(plan.fields.type)];
    const seller = sellerOf(listing, page);
    const title = decode(listing.title.rendered).trim();
    const amount = toNumber(first(plan.fields.price));
    const state = first(plan.fields.state);
    const city = first(plan.fields.place) ?? state ?? '';
    seller.city ||= state ?? '';
    const attributes = {};
    for (const [name, { from, as, unit }] of Object.entries(type.attributes)) {
      const all = [from]
        .flat()
        .flatMap((field) => listing[field] ?? [])
        .map((one) => decode(String(one)).trim())
        .filter(Boolean);
      if (!all.length) continue;
      const number = toNumber(all[0]);
      const value =
        as === 'list'
          ? [...new Set(all)]
          : as === 'number'
            ? number
            : as === 'measurement'
              ? number && { value: number, unit }
              : all[0];
      if (value !== undefined) attributes[name] = value;
    }
    return {
      id: `demo:${listing.id}`,
      slug: listing.slug,
      status: first(plan.fields.offer) === plan.soldWord ? 'sold' : 'live',
      type: type.type,
      title,
      description:
        withoutContacts(toText(listing.content.rendered)) || undefined,
      price: {
        amount: amount ?? 0,
        currency:
          /[A-Z]{3}/.exec(first(plan.fields.currency) ?? '')?.[0] ??
          plan.currency,
      },
      per: 'once',
      saleMode: amount ? 'fixed-price' : 'contact',
      sellerId: seller.id,
      sellerLogo: seller.logo,
      categoryId: categoryOf(type, attributes),
      attributes,
      pictures: (listing[plan.fields.photos] ?? []).map((one, index) =>
        picture(one, index ? `${title}, foto ${index + 1}` : title, {
          width,
          height,
        }),
      ),
      location: {
        city,
        country: plan.country,
        coordinates: plan.places[state] ?? plan.places[''],
      },
      quantity: 1,
      reviews: 0,
      views: toNumber(/([\d,.]+)\s*Vistas/.exec(page)?.[1]) ?? 0,
      favorites: 0,
      bids: 0,
      sponsored: isFeatured(site.featured, listing.slug),
      publishedAt: `${listing.date_gmt}.000Z`,
    };
  });

  const categories = Object.values(plan.types).flatMap(
    ({ type, label, id, below = {} }) =>
      [[label, id], ...Object.entries(below)].map(([name, own]) => ({
        id: own,
        name,
        type,
        parentId: own === id ? undefined : id,
      })),
  );

  const guides = site.posts.map((post) => toGuide(post, { people, picture }));
  const { comments, users } = toComments(site.comments, sellers);
  const pages = site.texts.map((text) => toPage(text, plan, picture));
  const addresses = [
    ...site.listings.map(({ link, id }) => [
      link,
      `listing/details/demo:${id}`,
    ]),
    ...[...sellers.values()].map(({ slug, id }) => [
      `/user/${slug}/`,
      `listing/sellers/${id}`,
    ]),
    ...site.posts.map(({ link, id }) => [
      link,
      `discovery/guides/guide/demo:${id}`,
    ]),
  ].map(([from, to]) => ({
    from: decodeURI(new URL(from, plan.site).pathname).replace(/^\/|\/$/g, ''),
    to,
  }));
  return {
    addresses,
    pages,
    listings,
    sellers: [...sellers.values()],
    categories,
    guides,
    comments,
    people: users,
    pictures: withFiles(pictures, plan),
  };
}

function categoryOf({ id, below = {}, kind }, attributes) {
  return below[attributes[kind]] ?? id;
}

function toGuide(post, { people, picture }) {
  const media = post._embedded?.['wp:featuredmedia']?.[0];
  const title = decode(post.title.rendered);
  const of = media?.media_details;
  const terms = post._embedded?.['wp:term']?.flat() ?? [];
  const named = (taxonomy) =>
    terms
      .filter((one) => one.taxonomy === taxonomy)
      .map(({ name }) => decode(name));
  const [topic = 'Blog', ...moreTopics] = named('category');
  const { sections, body } = partsOf(post, picture);
  const [summary = title] = sections.map(({ text }) => text).filter(Boolean);
  return {
    id: `demo:${post.id}`,
    slug: post.slug,
    status: 'published',
    title,
    summary:
      summary.length > 200 ? `${summary.slice(0, 197).trim()}…` : summary,
    sections,
    body,
    cover:
      media?.source_url &&
      picture(media.source_url, title, {
        width: of.width,
        height: of.height,
        isOriginal: true,
      }),
    topic,
    moreTopics,
    tags: named('post_tag'),
    kind: 'article',
    authorName: decode(people.get(post.author)?.name ?? ''),
    minutes: Math.max(
      1,
      Math.round(toText(post.content.rendered).split(/\s+/).length / 200),
    ),
    views: 0,
    publishedAt: `${post.date_gmt}.000Z`,
  };
}

/** What people said about the articles, and those of them who sell nothing. */
function toComments(all, sellers) {
  const users = new Map();
  const writerOf = ({ id, author, author_name: name, date_gmt: date }) => {
    const seller = sellers.get(author);
    if (seller) return seller.userId;
    // Whoever has no account there is somebody else each time.
    const user = `demo:${author ? 1000 + author : 1_000_000 + id}`;
    if (!users.has(user)) {
      users.set(user, {
        id: user,
        status: 'active',
        name: decode(name),
        role: 'member',
        city: '',
        language: 'es',
        verified: false,
        joinedAt: `${date}.000Z`,
      });
    }
    return user;
  };
  const comments = all.map((one) => ({
    id: `demo:${one.id}`,
    status: 'published',
    text: withoutContacts(toText(one.content.rendered)),
    authorId: writerOf(one),
    guideId: `demo:${one.post}`,
    writtenAt: `${one.date_gmt}.000Z`,
  }));
  return { comments, users: [...users.values()] };
}

/** Such as the terms. */
function toPage(text, { language }, picture) {
  const title = toText(text.title.rendered).replace(/\s*[\u200b\ufeff]/g, '');
  const { body } = partsOf(text, picture);
  // The page shows its title itself.
  const startsWithTitle =
    body[0]?.kind === 'heading' &&
    body[0].title.toLowerCase() === title.toLowerCase();
  return {
    id: `demo:${text.id}`,
    status: 'published',
    kind: 'page',
    title,
    slug: text.slug,
    summary: '',
    body: startsWithTitle ? body.slice(1) : body,
    topic: '',
    tags: [],
    language,
    authorId: 'demo:3',
    translations: [],
    figures: [],
    unlisted: false,
    publishedAt: `${text.date_gmt}.000Z`,
    updatedAt: `${text.modified_gmt}.000Z`,
    views: 0,
  };
}

/** Headings, texts and pictures, in their order. */
function partsOf(post, picture) {
  const html = post.content.rendered.replace(
    /<(style|script|svg)[\s\S]*?<\/\1>/g,
    '',
  );
  const body = [];
  const sections = [];
  const pieces = html.matchAll(
    /<h([1-6])[^>]*>([\s\S]*?)<\/h\1>|<img[^>]*?src="(https?:[^"]+)"[^>]*>|<(p|ul|ol)[^>]*>([\s\S]*?)<\/\4>/g,
  );
  for (const [whole, , heading, , , text] of pieces) {
    const id = `${post.id}-${body.length + 1}`;
    if (heading !== undefined) {
      const title = toText(heading);
      if (!title) continue;
      body.push({ id, kind: 'heading', title, level: 2 });
      sections.push({ heading: title, text: '' });
      continue;
    }
    for (const [tag, src] of whole.matchAll(
      /<img[^>]*?src="(https?:[^"]+)"[^>]*>/g,
    )) {
      const width = Number(/ width="(\d+)"/.exec(tag)?.[1] ?? 640);
      const height = Number(/ height="(\d+)"/.exec(tag)?.[1] ?? 400);
      body.push({
        id: `${id}-picture`,
        kind: 'picture',
        picture: picture(src, '', { width, height, isOriginal: true }),
        caption: '',
        width: 'text',
      });
    }
    const said =
      text === undefined ? '' : withoutContacts(unwrap(toText(text)));
    if (!said) continue;
    body.push({
      id,
      kind: 'text',
      text: {
        lines: said
          .split('\n')
          .map((line) => ({ kind: 'paragraph', text: [{ text: line }] })),
      },
    });
    const last = sections.at(-1);
    if (last) last.text = [last.text, said].filter(Boolean).join('\n\n');
    else sections.push({ heading: '', text: said });
  }
  return { body, sections };
}

function memberSince(page, now) {
  const [, count, word] =
    /Miembro hace:\s*(\d+)\s*([a-zñáéíóú]+)/.exec(page) ?? [];
  const days = Object.entries(SPANS).find(([one]) => word?.startsWith(one));
  const span = days ? Number(count) * days[1] * DAY : 0;
  // A day more, so it says the same as the site.
  return new Date(now.getTime() - span - DAY).toISOString();
}

function avatarIn(page, slug) {
  const at = page.indexOf(`/user/${slug}/`);
  if (at < 0) return undefined;
  const [, address] =
    /<img[^>]*?data-src(?:set)?="([^" ]+)/.exec(page.slice(at, at + 1200)) ??
    [];
  return address?.replace(/-\d+x\d+(\.\w+)$/, '$1');
}

const isFeatured = (page, slug) =>
  new RegExp(`card-v\\d--featured"[^>]*href="[^"]*/${slug}/"`).test(page);

/** The logo, the photo behind the title and the like. */
function withFiles(pictures, { site, files = {} }) {
  for (const [name, path] of Object.entries(files)) {
    pictures.set(name, [new URL(path, site).href]);
  }
  return pictures;
}
