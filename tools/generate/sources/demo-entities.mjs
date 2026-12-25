/**
 * What is special about each kind of thing in the demo.
 *
 *   make      TypeScript that returns the items of the first day. Knows `demo` as it was then, `chance` and
 *             `count(length, (number) => item)`. Leaves out the names of what is referred to
 *             and everything in `settle`.
 *   begin     what a new one starts with, for the fields nobody fills in. Zero, no, now and an
 *             empty list are there already. Knows `draft` and `number`
 *   settle    computed again after every change, from `item`
 *   refuses   what is checked before there is a new one
 *   problem   why it can't be like this: code that knows `after`, `before` and `table`, and gives a text or nothing
 *   made      what else happens when there is a new one
 *   top, helpers   more code, above the function that makes the source and inside it
 *   uses      names from the model, `from` names from the connection
 */
import { COMPANY_DEMO_ENTITIES } from '../company/demo.mjs';
import { EVENTS_DEMO_ENTITIES } from '../events/demo.mjs';
import { MARKETING_DEMO_ENTITIES } from '../marketing/demo.mjs';
import { CONTENT_DEMO_ENTITIES } from '../content/demo.mjs';
import { PLATFORM_DEMO_ENTITIES } from '../platform/demo.mjs';
import { FINANCE_AUCTION_DEMO_ENTITIES } from '../finance-auctions/demo.mjs';
import { FLEET_STAFF_DEMO_ENTITIES } from '../fleet-staff/demo.mjs';
import { PLANNED_DEMO_ENTITIES } from '../planned/demo.mjs';
export const DEMO_ENTITIES = {
  user: {
    make: `return demo.world.people.map(({ id, name, email, role, city }, index) => ({
      id,
      name,
      email,
      role,
      status: index < 3 ? 'active' : chance.weighted({ active: 20, invited: 1, blocked: 1, closed: 1 }),
      phone: chance.happens(0.6) ? \`+447700900\${100 + index}\` : undefined,
      picture: chance.happens(0.7) ? draw({ motif: 'person', hue: (index * 47) % 360, alt: name }) : undefined,
      city: city.name,
      language: demo.configuration.language,
      about: chance.happens(0.5) ? chance.pick(ABOUT) : undefined,
      verified: index < 3 || chance.happens(0.6),
      purchases: Math.round(chance.mostlyLow(0, 40)),
      joinedAt: demo.at(-chance.between(40, 1_500)),
      lastSeenAt: demo.at(-chance.mostlyLow(0, 30)),
    }));`,
    before: `const ABOUT = [
      'Collects old maps and answers within a day.',
      'Looking for things that last.',
      'Weekend tinkerer with too many projects.',
      'Moved here last year and still furnishing.',
      'Buys less, but better.',
    ];`,
    from: ['draw'],
    draft: {
      name: 'Juno Hale',
      email: 'juno@mail.invalid',
      role: 'member',
      language: 'en',
    },
  },
  address: {
    make: `return demo.world.addresses.map(({ id, userId, label, street, city }, index) => ({
      id,
      userId,
      label,
      street,
      recipient: demo.nameOf('user', userId),
      extra: chance.happens(0.3) ? chance.pick(['2nd floor', 'Back entrance', 'Door 7']) : undefined,
      postalCode: city.postalCode,
      city: city.name,
      country: city.country,
      phone: chance.happens(0.4) ? \`+447700900\${200 + index}\` : undefined,
      coordinates: near(city.coordinates, chance),
      use: label === 'Home' ? 'delivery' : chance.pick(['billing', 'pickup'] as const),
      preferred: label === 'Home',
      instructions: chance.happens(0.25) ? chance.pick(['Ring twice', 'Leave it with the neighbour']) : undefined,
    }));`,
    before: `const near = ({ latitude, longitude }: Coordinates, chance: Chance): Coordinates => ({
      latitude: latitude + chance.between(-90, 90) / 2_000,
      longitude: longitude + chance.between(-90, 90) / 2_000,
    });`,
    types: [
      `import type { Coordinates } from '@marketplace/toolkit/geometry';`,
    ],
    draft: {
      label: 'Summer house',
      userId: 'demo:1',
      recipient: 'Ada Field',
      street: '3 Ferry Quay',
      postalCode: '30150',
      city: 'Port Alder',
      country: 'ES',
      use: 'delivery',
      preferred: false,
    },
  },
  metric: {
    make: `return count(60, (number) => {
      const [name, label, group, unit, low, high, goodWhen] = KNOWN[(number - 1) % KNOWN.length];
      const period = PERIODS[Math.floor((number - 1) / KNOWN.length) % PERIODS.length];
      let value = chance.between(low, high);
      const points = count(12, (step) => {
        value = Math.max(0, Math.round(value * (0.9 + chance.next() * 0.22) * 10) / 10);
        return { at: demo.at((step - 12) * DAYS[period]), value };
      });
      return {
        id: \`demo:\${number}\`,
        name: \`\${name}-per-\${period}\`,
        label,
        group,
        unit,
        goodWhen,
        period,
        points,
        explanation: \`\${label}, counted once per \${period}. Cancelled ones don’t count.\`,
        value: points[11].value,
        before: points[10].value,
        target: chance.happens(0.5) ? Math.round(high * 1.1) : undefined,
        measuredAt: demo.at(-chance.next()),
      };
    });`,
    before: `const KNOWN = [
      ['visits', 'Visits', 'traffic', 'count', 900, 9_000, 'up'],
      ['searches', 'Searches', 'traffic', 'count', 700, 7_000, 'up'],
      ['orders', 'Orders', 'sales', 'count', 20, 400, 'up'],
      ['revenue', 'Revenue', 'sales', 'money', 4_000, 90_000, 'up'],
      ['conversion', 'Visits that end in an order', 'sales', 'percent', 1, 6, 'up'],
      ['new-listings', 'New listings', 'supply', 'count', 30, 600, 'up'],
      ['active-sellers', 'Active sellers', 'supply', 'count', 40, 60, 'up'],
      ['first-answer', 'Time to the first answer', 'service', 'seconds', 900, 9_000, 'down'],
      ['open-cases', 'Open cases', 'service', 'count', 3, 60, 'down'],
      ['returns', 'Orders sent back', 'service', 'percent', 1, 9, 'down'],
      ['ad-clicks', 'Clicks on ads', 'advertising', 'count', 40, 2_000, 'up'],
      ['ad-spend', 'Spent on ads', 'advertising', 'money', 200, 6_000, 'up'],
      ['saved', 'Listings saved', 'traffic', 'count', 60, 900, 'up'],
      ['offers', 'Offers made', 'sales', 'count', 10, 160, 'up'],
      ['load-time', 'Time until a page shows', 'service', 'seconds', 1, 4, 'down'],
    ] as const;
    const PERIODS = ['day', 'week', 'month', 'quarter'] as const;
    const DAYS = { day: 1, week: 7, month: 30, quarter: 91 };`,
    draft: {
      name: 'parcels-per-day',
      label: 'Parcels',
      group: 'service',
      explanation: 'Handed over today.',
      unit: 'count',
      value: 12,
      period: 'day',
      goodWhen: 'up',
      points: [],
    },
  },
  'media-asset': {
    before: `/** The one film the demo has. */
const FILM = { address: '/demo/workshop.mp4', seconds: 24, bytes: 260_497 };
    const PRESS_PICTURES = [
      ['house', 'The main office in the evening', 'Der Hauptsitz am Abend', 'La sede por la tarde'],
      ['tool', 'In the workshop', 'In der Werkstatt', 'En el taller'],
      ['person', 'Ines Aldermoor, chief executive', 'Ines Aldermoor, Geschäftsführung', 'Ines Aldermoor, dirección general'],
      ['box', 'All eleven box sizes', 'Alle elf Kartongrößen', 'Los once tamaños de caja'],
      ['truck', 'Ready to leave', 'Kurz vor der Abfahrt', 'A punto de salir'],
      ['screen', 'The app on a tablet', 'Die App auf einem Tablet', 'La aplicación en una tableta'],
      ['bicycle', 'By bicycle through the old town', 'Mit dem Rad durch die Altstadt', 'En bici por el casco antiguo'],
      ['person', 'Tobiah Renn, money and planning', 'Tobiah Renn, Finanzen und Planung', 'Tobiah Renn, finanzas y planificación'],
      ['coin', 'The first euro, framed', 'Der erste Euro, gerahmt', 'El primer euro, enmarcado'],
    ] as const;`,
    // Another picture means another file.
    settle: {
      address:
        "item.kind === 'image' && item.picture ? item.picture.src : item.address",
    },
    make: `const { language, listings } = demo.world;
    const ofSellers = listings.slice(0, 120).map(({ title, pictures, sellerId }, index) => {
      const view = index % 3;
      const picture = pictures[view] ?? pictures[0];
      // The one film the demo has, about a few of them.
      const isFilm = index % 24 === 5;
      const words = title.toLowerCase().replace(/[^a-z\\d]+/g, '-');
      const name = isFilm ? \`\${words}-film.mp4\` : \`\${words}-\${view + 1}.svg\`;
      return {
        id: \`demo:\${index + 1}\`,
        status: chance.weighted({ ready: 18, processing: 1, rejected: 1, archived: 2 }),
        name,
        kind: isFilm ? ('video' as const) : ('image' as const),
        picture,
        address: isFilm ? FILM.address : picture.src,
        seconds: isFilm ? FILM.seconds : undefined,
        alt: picture.alt,
        credit: chance.happens(0.4) ? 'Studio Orrin' : undefined,
        folder: chance.pick(['Products', 'Guides', 'Banners']),
        tags: chance.some(['front', 'detail', 'outdoor', 'studio'], 2),
        bytes: isFilm ? FILM.bytes : picture.src.length,
        ownerId: demo.world.sellers.find(({ id }) => id === sellerId)?.userId ?? 'demo:2',
        uploadedAt: demo.at(-chance.mostlyLow(0, 400)),
      };
    });
    // Free for everybody who writes about the company.
    const forThePress = PRESS_PICTURES.map(([motif, ...names], index) => {
      const alt = names[['en', 'de', 'es'].indexOf(language)] ?? names[0];
      const picture = draw({ motif, hue: (index * 53 + 20) % 360, view: index % 3, alt });
      return {
        id: \`demo:\${ofSellers.length + index + 1}\`,
        status: 'ready' as const,
        name: \`press-\${String(index + 1).padStart(2, '0')}.svg\`,
        kind: 'image' as const,
        picture,
        address: picture.src,
        alt,
        credit: ['Studio Orrin', 'Lindis Farrow', 'Archive'][index % 3],
        folder: 'Press',
        tags: ['press'],
        bytes: picture.src.length,
        ownerId: 'demo:3',
        uploadedAt: demo.at(-20 * (index + 1)),
      };
    });
    return [...ofSellers, ...forThePress];`,
    from: ['draw'],
    begin: { address: "draft.picture?.src ?? ''" },
    draft: {
      bytes: 48_000,
      name: 'pier.jpg',
      kind: 'image',
      folder: 'Banners',
      tags: ['outdoor'],
      ownerId: 'demo:3',
    },
  },
  client: {
    make: `return demo.world.clients.map(({ id, name }, index) => {
      const contact = demo.world.people[(index * 5) % 80];
      const size = chance.weighted({ starter: 4, growth: 3, enterprise: 1 });
      return {
        id,
        name,
        status: chance.weighted({ active: 9, trial: 2, paused: 1, ended: 1 }),
        logo: drawLogo(name, (index * 61) % 360),
        contactName: contact.name,
        contactEmail: contact.email,
        country: contact.city.country,
        package: size,
        monthlyFee: demo.money(FEES[size] + chance.between(0, 8) * 25),
        markets: size === 'starter' ? 1 : chance.between(2, 9),
        usage: chance.between(8, 104),
        signedAt: demo.at(-chance.between(20, 1_200)),
        renewsAt: demo.at(chance.between(5, 360)),
      };
    });`,
    before: `const FEES = { starter: 240, growth: 1_400, enterprise: 6_200 };`,
    from: ['drawLogo'],
    draft: {
      name: 'Pellworth Boats',
      contactName: 'Nell Marsh',
      contactEmail: 'nell@mail.invalid',
      country: 'DE',
      package: 'starter',
      monthlyFee: { amount: 240, currency: 'EUR' },
      renewsAt: '2027-01-01T00:00:00Z',
    },
  },
  market: {
    make: `const { language, currency, modules } = demo.configuration;
    return demo.world.markets.map(({ id, name }, index) => {
      const status = index ? chance.weighted({ live: 8, draft: 2, maintenance: 1, closed: 1 }) : 'live';
      const slug = name.toLowerCase().replace(/[^a-z\\d]+/g, '-');
      return {
        id,
        name,
        status,
        clientId: demo.world.clients[index % 6].id,
        address: \`\${slug}.invalid\`,
        logo: drawLogo(name, (index * 83) % 360),
        claim: chance.pick(CLAIMS),
        country: chance.pick(['AT', 'DE', 'ES', 'CH', 'IT']),
        // The first one is where you are.
        language: index ? chance.pick(['en', 'de', 'es']) : language,
        currency: index ? chance.pick(['EUR', 'CHF']) : currency,
        blueprint: chance.pick(['Goods', 'Homes', 'Rentals']),
        modules: index ? chance.some(MODULES, 5) : modules,
        listings: index ? Math.round(chance.mostlyLow(40, 90_000)) : demo.world.listings.length,
        version: chance.between(1, 60),
        publishedAt: status === 'draft' ? undefined : demo.at(-chance.mostlyLow(0, 90)),
      };
    });`,
    before: `const CLAIMS = ['Good things from people nearby.', 'Everything has a second life.', 'Found today, yours tomorrow.'];
    const MODULES = ['purchase/bag', 'purchase/offers', 'purchase/auctions', 'listing/reviews', 'listing/questions', 'search/map-search', 'discovery/guides', 'selling/editor'];`,
    from: ['drawLogo'],
    begin: { version: '1' },
    settle: {
      publishedAt:
        "item.publishedAt ?? (item.status === 'live' ? demo.at(0) : undefined)",
    },
    draft: {
      name: 'Pellworth Pier',
      clientId: 'demo:4',
      address: 'pier.invalid',
      country: 'DE',
      language: 'de',
      currency: 'EUR',
      blueprint: 'Goods',
      modules: [],
    },
  },
  category: {
    make: `return demo.world.categories.map(({ id, name, path, parentId, type, goods }, index) => ({
      id,
      name,
      path,
      parentId,
      status: index % 14 === 13 ? ('hidden' as const) : ('visible' as const),
      marketId: 'demo:1',
      description: chance.pick(['Checked, cleaned and ready to go.', 'Hard to find anywhere else.', 'From people nearby and shops we know.']),
      picture: draw({ motif: goods.motif, hue: (index * 53) % 360, view: index % 3, alt: name }),
      types: [type],
      position: index + 1,
      featured: index % 10 === 0 || index === 1,
      listings: demo.world.listings.filter((listing) => listing.categoryId === id || (!parentId && listing.type === type)).length,
    }));`,
    from: ['draw'],
    begin: { marketId: "'demo:1'" },
    few: true,
    draft: {
      name: 'Boat house',
      path: 'boat-house',
      types: ['item'],
      position: 99,
      featured: false,
    },
  },
  seller: {
    make: `return demo.world.sellers.map(({ id, name, userId, kind, city, addressId }, index) => {
      const status = index ? chance.weighted({ active: 16, away: 2, pending: 1, blocked: 1, closed: 1 }) : 'active';
      return {
        id,
        name,
        userId,
        kind,
        status,
        logo: kind === 'professional' ? drawLogo(name, (index * 71) % 360) : undefined,
        cover: draw({ motif: 'landscape', hue: (index * 71) % 360, view: index % 2, alt: \`Where \${name} works\` }),
        about: chance.pick(ABOUT),
        specialties: chance.some(['Fast answers', 'Careful packing', 'Rare pieces', 'Repairs', 'Home delivery'], 2),
        featuredIds: demo.world.listings.filter((listing) => listing.sellerId === id && listing.status === 'live').slice(0, index % 3 ? 0 : 3).map((listing) => listing.id),
        addressId,
        city: city.name,
        ...(kind === 'professional' && status !== 'pending' ? businessOf(name, index) : {}),
        rating: status === 'pending' ? 0 : chance.between(36, 50) / 10,
        reviews: Math.round(chance.mostlyLow(2, 800)),
        sales: Math.round(chance.mostlyLow(5, 4_000)),
        answersWithin: chance.between(1, 30),
        verified: kind === 'professional' && status !== 'pending',
        joinedAt: demo.at(-chance.between(30, 2_500)),
      };
    });`,
    before: `const ABOUT = [
      'A family business since 1987. Everything is checked before it leaves.',
      'Small, careful and quick to answer.',
      'We only sell what we would keep ourselves.',
      'Come by on Saturdays, the coffee is on us.',
    ];
    const businessOf = (name: string, index: number) => ({
      legalName: \`\${name} Ltd\`,
      registrationNumber: \`HR \${20_400 + index * 7}\`,
      contactEmail: \`hello@\${name.toLowerCase().replaceAll(/[^a-z]+/g, '-')}.invalid\`,
      contactPhone: \`+43 1 555\${String(100 + index).padStart(4, '0')}\`,
    });`,
    from: ['draw', 'drawLogo'],
    begin: { answersWithin: '24' },
    draft: {
      name: 'Pellworth Pier',
      userId: 'demo:70',
      kind: 'private',
      specialties: [],
      city: 'Port Alder',
    },
  },
  listing: {
    make: `return demo.world.listings.map((listing, index) => {
      const { id, status, type, title, description, price, per, saleMode, sellerId, categoryId, attributes, pictures, city, publishedAt, goods } = listing;
      const isAuction = saleMode === 'auction';
      const isReduced = !isAuction && chance.happens(0.2);
      return {
        id,
        status,
        type,
        title,
        price,
        per,
        saleMode,
        sellerId,
        categoryId,
        attributes,
        pictures,
        publishedAt,
        description,
        previousPrice: isReduced ? demo.money(Math.ceil(price.amount * (1.08 + chance.next() * 0.2))) : undefined,
        location: { city: city.name, country: city.country, coordinates: near(city.coordinates, chance) },
        quantity: status === 'sold' ? 0 : price.amount < 200 && per === 'once' ? chance.between(1, 12) * (attributes['price-steps'] ? 40 : 1) : 1,
        rating: chance.happens(0.5) ? chance.between(32, 50) / 10 : undefined,
        reviews: Math.round(chance.mostlyLow(0, 60)),
        views: Math.round(chance.mostlyLow(8, 6_000)),
        favorites: Math.round(chance.mostlyLow(0, 260)),
        bids: isAuction ? chance.between(0, 24) : 0,
        endsAt: isAuction ? demo.at(0.1 + chance.mostlyLow(0, 12)) : undefined,
        sponsored: index % 11 === 4,
        videoAddress: index % 4 === 1 && !NOT_FILMED.has(goods.motif) ? '/demo/tour.mp4' : undefined,
      };
    });`,
    before: `const near = ({ latitude, longitude }: Coordinates, chance: Chance): Coordinates => ({
      latitude: latitude + chance.between(-90, 90) / 1_500,
      longitude: longitude + chance.between(-90, 90) / 1_500,
    });

    /** Markets with these show what a page looks like without a video. */
    const NOT_FILMED: ReadonlySet<string> = new Set(['chair', 'frame', 'lamp', 'ticket']);`,
    types: [
      `import type { Coordinates } from '@marketplace/toolkit/geometry';`,
    ],
    draft: {
      type: 'item',
      title: 'Pellworth rowing boat',
      price: { amount: 480, currency: 'EUR' },
      per: 'once',
      saleMode: 'offers',
      sellerId: 'demo:1',
      categoryId: 'demo:1',
      attributes: { oars: 2 },
      pictures: [],
      location: {
        city: 'Port Alder',
        country: 'ES',
        coordinates: { latitude: 43.8, longitude: -30.3 },
      },
      quantity: 1,
    },
  },
  collection: {
    make: `return count(60, (number) => {
      const [name, kind] = THEMES[(number - 1) % THEMES.length];
      const place = CITIES[number % CITIES.length].name;
      const listings = chance.some(demo.world.listings, chance.between(4, 10));
      const { goods, title } = listings[0];
      return {
        id: \`demo:\${number}\`,
        name: number > THEMES.length ? \`\${name}: \${place}\` : name,
        kind,
        status: chance.weighted({ published: 8, draft: 1, archived: 1 }),
        description: \`From \${title} to \${listings[listings.length - 1].title}.\`,
        cover: draw({ motif: goods.motif, hue: (number * 67) % 360, view: number % 3, alt: name }),
        curator: personName(chance.pick([3, 27, 54])),
        listingIds: listings.map(({ id }) => id),
        followers: Math.round(chance.mostlyLow(3, 5_000)),
        featured: number < 5,
        updatedAt: demo.at(-chance.mostlyLow(0, 60)),
      };
    });`,
    before: `const THEMES = [
      ['Picked this week', 'editorial'], ['Under the radar', 'editorial'], ['Ready for spring', 'seasonal'],
      ['Most saved', 'automatic'], ['Made to last', 'editorial'], ['Small prices', 'automatic'],
      ['Weekend finds', 'editorial'], ['Just arrived', 'automatic'], ['For a new start', 'seasonal'],
      ['Our favourites', 'editorial'], ['Quiet beauties', 'editorial'], ['Ending soon', 'automatic'],
    ] as const;`,
    from: ['draw', 'CITIES', 'personName'],
    draft: {
      name: 'Down by the pier',
      curator: 'Noor Vale',
      kind: 'editorial',
      listingIds: ['demo:1', 'demo:2'],
      featured: false,
    },
  },
  guide: {
    make: `const { categories, language } = demo.world;
    const types = categories.filter(({ parentId }) => !parentId);
    return count(60, (number) => {
      const { name: label, goods } = types[(number - 1) % types.length];
      const guide = guideAbout({ goods, label, language }, Math.floor((number - 1) / types.length));
      const isEvent = guide.kind === 'event';
      const status = chance.weighted({ published: 8, draft: 1, archived: 1 });
      const cover = draw({ motif: goods.motif, hue: (number * 41) % 360, view: number % 2, alt: guide.title });
      return {
        ...guide,
        id: \`demo:\${number}\`,
        status,
        cover,
        body: guideBlocks(guide, cover),
        authorName: personName(chance.pick([3, 27, 54])),
        minutes: chance.between(2, 14),
        startsAt: isEvent ? demo.at(chance.between(2, 80)) : undefined,
        views: Math.round(chance.mostlyLow(30, 9_000)),
        publishedAt: status === 'draft' ? undefined : demo.at(-chance.mostlyLow(1, 300)),
      };
    });`,
    from: ['draw', 'guideAbout', 'guideBlocks', 'personName'],
    settle: {
      publishedAt:
        "item.publishedAt ?? (item.status === 'published' ? demo.at(0) : undefined)",
    },
    draft: {
      title: 'How to row',
      summary: 'Sit down first.',
      sections: [],
      topic: 'Care',
      kind: 'article',
      authorName: 'Noor Vale',
      minutes: 3,
    },
  },
  review: {
    make: `return count(160, (number) => {
      const listing = chance.pick(demo.world.listings);
      const [rating, title, text] = chance.pick(SAID);
      return {
        id: \`demo:\${number}\`,
        status: chance.weighted({ published: 16, pending: 2, hidden: 1, rejected: 1 }),
        rating,
        title,
        text,
        authorId: demo.world.somebody(chance).id,
        listingId: listing.id,
        sellerId: listing.sellerId,
        pictures: chance.happens(0.2) ? listing.pictures.slice(1, 3) : [],
        verified: chance.happens(0.75),
        helpful: Math.round(chance.mostlyLow(0, 60)),
        answer: chance.happens(0.3) ? (rating > 3 ? 'Thank you! Enjoy it.' : 'We are sorry. Please write to us and we make it right.') : undefined,
        writtenAt: demo.at(-chance.mostlyLow(0, 400)),
      };
    });`,
    before: `/** Most people are happy, as everywhere. */
    const SAID = [
      [5, 'Better than expected', 'It looks exactly like in the pictures and works perfectly.'],
      [5, 'Would buy again', 'Friendly, quick and carefully packed.'],
      [5, 'A real find', 'I had been looking for this for two years.'],
      [5, 'Perfect', 'Nothing to add. Thank you!'],
      [4, 'Very good', 'A small scratch nobody mentioned, everything else is great.'],
      [4, 'Happy with it', 'Took a day longer than promised, but worth the wait.'],
      [4, 'Recommended', 'Easy to talk to, and it was ready when I came.'],
      [3, 'It’s all right', 'Does what it should. For the price I expected a little more.'],
      [2, 'Needs work', 'It was dirty and one part was missing. They sent it later.'],
      [1, 'Not as described', 'It did not work when it arrived, and I waited a week for an answer.'],
    ] as const;`,
    draft: {
      rating: 5,
      title: 'Floats',
      text: 'And it is fast.',
      authorId: 'demo:1',
      listingId: 'demo:4',
      sellerId: 'demo:1',
      pictures: [],
    },
  },
  comment: {
    make: `return count(demo.world.guides.length && 60, (number) => ({
      id: \`demo:\${number}\`,
      status: chance.weighted({ published: 14, hidden: 1 }),
      text: chance.pick(SAID),
      authorId: demo.world.somebody(chance).id,
      guideId: chance.pick(demo.world.guides).id,
      writtenAt: demo.at(-chance.mostlyLow(0.1, 200)),
    }));`,
    before: `const SAID = [
      'This saved me an afternoon. Thank you!',
      'I would add one thing: ask for the papers first.',
      'Is there a list of this to print?',
      'I did it the other way round, and it cost me twice as much.',
      'Good advice, also for somebody who has done it before.',
      'The second part is the one people skip. Don’t.',
    ];`,
    problem: 'commentProblem(after)',
    uses: ['commentProblem'],
    draft: { text: 'Now I know.', authorId: 'demo:1', guideId: 'demo:4' },
  },
  question: {
    make: `return count(90, (number) => {
      const listing = chance.pick(demo.world.listings);
      const [text, answer] = ASKED[number % ASKED.length];
      const isAnswered = chance.happens(0.7);
      const days = chance.mostlyLow(0.2, 190);
      return {
        id: \`demo:\${number}\`,
        status: isAnswered ? ('answered' as const) : chance.weighted({ open: 8, hidden: 1 }),
        text,
        askedById: demo.world.somebody(chance).id,
        listingId: listing.id,
        answer: isAnswered ? answer : undefined,
        answeredById: isAnswered ? demo.world.sellers.find(({ id }) => id === listing.sellerId)?.userId : undefined,
        helpful: Math.round(chance.mostlyLow(0, 30)),
        askedAt: demo.at(-days),
        answeredAt: isAnswered ? demo.at(-days * 0.9) : undefined,
      };
    });`,
    before: `const ASKED = [
      ['Is it still available?', 'Yes, it is.'],
      ['Can I come and see it on Saturday?', 'Sure. Any time after ten.'],
      ['How old is it?', 'I have had it for about three years.'],
      ['Do you also send it?', 'Yes, well packed and insured.'],
      ['Is there anything wrong with it?', 'Only what you see in the last picture.'],
      ['Would you take a little less?', 'For somebody who picks it up this week, yes.'],
      ['Are the papers still there?', 'All of them, in a folder.'],
    ] as const;`,
    settle: {
      answeredAt: 'item.answeredAt ?? (item.answer ? demo.at(0) : undefined)',
    },
    draft: { text: 'Does it float?', askedById: 'demo:1', listingId: 'demo:4' },
  },
  booking: {
    make: `const listings = demo.world.listings.filter(({ saleMode }) => saleMode !== 'auction');
    return count(90, (number) => {
      const { id: listingId, saleMode, price, city } = chance.pick(listings.length ? listings : demo.world.listings);
      const kind = saleMode === 'booking' ? 'stay' : chance.pick(['viewing', 'reservation', 'appointment'] as const);
      const starts = Math.floor(chance.next() * 90) - 30 + chance.between(9, 17) / 24;
      const days = kind === 'stay' ? chance.between(2, 9) : 1 / 24;
      const isOver = starts + days < 0;
      const total = kind === 'stay' ? price.amount * days : undefined;
      return {
        id: \`demo:\${number}\`,
        status: isOver ? chance.weighted({ completed: 8, missed: 1, cancelled: 1 }) : chance.weighted({ confirmed: 6, requested: 3, declined: 1 }),
        listingId,
        guestId: demo.world.somebody(chance).id,
        kind,
        startsAt: demo.at(starts),
        endsAt: demo.at(starts + days),
        people: chance.between(1, kind === 'stay' ? 6 : 2),
        total: total ? demo.money(total) : undefined,
        deposit: total ? demo.money(total * 0.2) : undefined,
        place: \`\${chance.pick(streetNames(demo.world.language))}, \${city.name}\`,
        note: chance.happens(0.3) ? chance.pick(['We arrive by train.', 'Can we bring a dog?', 'I have been there before.']) : undefined,
        bookedAt: demo.at(Math.min(starts, 0) - chance.mostlyLow(1, 20)),
      };
    });`,
    from: ['streetNames'],
    draft: {
      listingId: 'demo:4',
      guestId: 'demo:1',
      kind: 'viewing',
      startsAt: '2026-04-01T10:00:00Z',
      endsAt: '2026-04-01T11:00:00Z',
      people: 2,
      place: 'Ferry Quay, Port Alder',
    },
  },
  offer: {
    make: `const listings = demo.world.listings.filter(({ saleMode }) => saleMode === 'offers');
    return count(90, (number) => {
      const { id: listingId, sellerId, price: askingPrice } = chance.pick(listings.length ? listings : demo.world.listings);
      const status = chance.weighted({ open: 5, countered: 2, accepted: 2, paid: 3, declined: 2, withdrawn: 1, expired: 2 });
      const share = 0.7 + chance.next() * 0.28;
      const isOpen = status === 'open' || status === 'countered' || status === 'accepted';
      const days = isOpen ? chance.next() * 2 : chance.mostlyLow(3, 30);
      return {
        id: \`demo:\${number}\`,
        status,
        listingId,
        sellerId,
        askingPrice,
        buyerId: demo.world.somebody(chance).id,
        amount: demo.money(Math.max(1, Math.round(askingPrice.amount * share))),
        counterAmount: status === 'countered' ? demo.money(Math.max(1, Math.round(askingPrice.amount * (share + 1) / 2))) : undefined,
        message: chance.happens(0.6) ? chance.pick(['I can pick it up tomorrow.', 'Would that work for you?', 'Cash, this week.']) : undefined,
        madeAt: demo.at(-days),
        expiresAt: demo.at(2 - days),
      };
    });`,
    begin: {
      askingPrice: 'demo.listing(draft.listingId)?.price ?? draft.amount',
    },
    draft: {
      listingId: 'demo:4',
      buyerId: 'demo:1',
      sellerId: 'demo:1',
      amount: { amount: 20, currency: 'EUR' },
      expiresAt: '2026-03-11T12:00:00Z',
    },
  },
  bid: {
    make: `const auctions = demo.world.listings.filter(({ saleMode }) => saleMode === 'auction');
    const listings = (auctions.length ? auctions : demo.world.listings).slice(0, 28);
    // Five on each, every one higher and later than the one before.
    return listings.flatMap(({ id: listingId, price }, index) => {
      const endsAt = demo.at(0.5 + chance.mostlyLow(0, 11));
      return count(5, (step) => {
        const position = 6 - step;
        const amount = Math.max(1, Math.round(price.amount * (0.6 + step * 0.08)));
        return {
          id: \`demo:\${index * 5 + step}\`,
          status: position === 1 ? ('leading' as const) : ('outbid' as const),
          listingId,
          bidderId: demo.world.somebody(chance).id,
          amount: demo.money(amount),
          maximum: position === 1 && chance.happens(0.4) ? demo.money(Math.ceil(amount * 1.2)) : undefined,
          automatic: chance.happens(0.2),
          position,
          placedAt: demo.at(-position * 0.9 - chance.next() * 0.5),
          endsAt,
        };
      });
    });`,
    begin: {
      status: "'leading'",
      position: '1',
      endsAt: 'on(draft.listingId)[0]?.endsAt ?? demo.at(7)',
    },
    helpers: `/** The other bids for the same thing. */
    const on = (listingId: string) => table.all().filter((bid) => bid.listingId === listingId);`,
    made: `for (const other of on(bid.listingId)) {
        if (other.id === bid.id || other.status === 'withdrawn') continue;
        table.put({ ...other, position: other.position + 1, status: other.status === 'leading' ? 'outbid' : other.status });
      }`,
    refuses: `const highest = highestBid(on(draft.listingId).filter(isBidOpen));
      if (highest && draft.amount.amount <= highest.amount.amount) {
        throw new ApiError(409, 'Somebody already bids more than that');
      }`,
    uses: ['highestBid', 'isBidOpen'],
    draft: {
      listingId: 'demo:4',
      bidderId: 'demo:1',
      amount: { amount: 9000000, currency: 'EUR' },
    },
  },
  order: {
    make: `return demo.world.orders.map(({ lines, ...order }) => {
      const isOpen = ['placed', 'paid', 'preparing', 'shipped'].includes(order.status);
      return {
        id: order.id,
        status: order.status,
        number: order.number,
        buyerId: order.buyerId,
        sellerId: order.sellerId,
        addressId: order.addressId,
        delivery: order.delivery,
        placedAt: order.placedAt,
        lines: lines.map(({ listing, quantity }) => ({
          listingId: listing.id,
          listingName: listing.title,
          quantity,
          price: listing.price,
          picture: listing.pictures[0],
        })),
        deliveryMode: order.status === 'ready' ? ('pickup' as const) : order.subtotal.amount > 2_000 ? ('freight' as const) : ('parcel' as const),
        note: chance.happens(0.15) ? 'Please pack it as a present.' : undefined,
        expectedAt: isOpen ? demo.at(chance.between(1, 9)) : undefined,
      };
    });`,
    begin: {
      number: '`A-${10_400 + number}`',
      delivery:
        "demo.money(draft.deliveryMode === 'parcel' && orderSubtotal(draft.lines, currency).amount <= 500 ? 5.9 : 0)",
    },
    helpers: `const { currency } = market;`,
    settleBefore: `const subtotal = orderSubtotal(item.lines, currency);
      const total = sumMoney([subtotal, item.delivery], currency);`,
    settle: {
      subtotal: 'subtotal',
      total: 'total',
      tax: '/* Twenty percent, which the prices already include. */ demo.money(total.amount / 6)',
    },
    uses: ['orderSubtotal'],
    imports: [`import { sumMoney } from '@marketplace/toolkit/money';`],
    draft: {
      buyerId: 'demo:1',
      sellerId: 'demo:1',
      lines: [
        {
          listingId: 'demo:4',
          listingName: '',
          quantity: 2,
          price: { amount: 30, currency: 'EUR' },
        },
      ],
      addressId: 'demo:1',
      deliveryMode: 'parcel',
    },
    expects: {
      total: { amount: 65.9, currency: 'EUR' },
      tax: { amount: 10.98, currency: 'EUR' },
    },
  },
  shipment: {
    make: `const sent = demo.world.orders.filter(({ status }) => status !== 'placed' && status !== 'cancelled');
    return sent.slice(0, 90).map((order, index) => {
      const status = STATUS[order.status];
      const seller = demo.world.sellers.find(({ id }) => id === order.sellerId);
      const isBack = order.status === 'returned';
      const from = seller?.addressId ?? 'demo:2';
      const placed = (Date.parse(order.placedAt) - demo.now().getTime()) / 86_400_000;
      return {
        id: \`demo:\${index + 1}\`,
        status,
        trackingNumber: \`HH\${740_000 + index * 37}\`,
        orderId: order.id,
        carrier: chance.pick(['Hollow Express', 'Pellworth Post', 'Heavy Haul']),
        direction: isBack ? ('return' as const) : ('outbound' as const),
        fromAddressId: isBack ? order.addressId : from,
        toAddressId: isBack ? from : order.addressId,
        weight: chance.between(1, 40),
        parcels: chance.between(1, 3),
        cost: order.delivery.amount ? order.delivery : undefined,
        events:
          status === 'preparing'
            ? []
            : STEPS.slice(0, status === 'delivered' ? 4 : 2).map((text, step) => ({
                at: demo.at(placed * (0.8 - step * 0.2)),
                place: CITIES[(index + step) % CITIES.length].name,
                text,
              })),
        sentAt: status === 'preparing' ? undefined : demo.at(placed * 0.8),
        expectedAt: status === 'delivered' ? undefined : demo.at(chance.between(1, 6)),
      };
    });`,
    before: `const STATUS = {
      placed: 'preparing', paid: 'preparing', preparing: 'preparing', ready: 'preparing',
      shipped: 'sent', delivered: 'delivered', returned: 'delivered', cancelled: 'cancelled',
    } as const;
    const STEPS = ['Handed over', 'Sorted', 'On the van', 'Delivered'];`,
    from: ['CITIES'],
    settle: {
      sentAt:
        "item.sentAt ?? (item.status === 'sent' ? demo.at(0) : undefined)",
    },
    draft: {
      trackingNumber: 'HH1',
      orderId: 'demo:4',
      carrier: 'Pellworth Post',
      direction: 'outbound',
      fromAddressId: 'demo:2',
      toAddressId: 'demo:1',
      weight: 3,
      parcels: 1,
      events: [],
    },
  },
  payment: {
    make: `return demo.world.orders.slice(0, 110).map(({ id, number, buyerId, status, total, placedAt }, index) => {
      const method = chance.weighted({ card: 6, wallet: 3, 'bank-transfer': 2, installments: 1, 'gift-card': 1 });
      const state = STATUS[status];
      const isPartly = state === 'paid' && index % 17 === 0;
      return {
        id: \`demo:\${index + 1}\`,
        status: isPartly ? ('partly-refunded' as const) : state,
        reference: \`P-\${number}\`,
        orderId: id,
        payerId: buyerId,
        purpose: 'order' as const,
        amount: total,
        refunded: state === 'refunded' ? total : isPartly ? demo.money(total.amount / 4) : undefined,
        method,
        methodText: SHOWN[method],
        risk: Math.round(chance.mostlyLow(0, 95)),
        createdAt: placedAt,
        settledAt: state === 'pending' || state === 'cancelled' ? undefined : placedAt,
      };
    });`,
    before: `const STATUS = {
      placed: 'pending', paid: 'paid', preparing: 'paid', ready: 'paid', shipped: 'paid',
      delivered: 'paid', returned: 'refunded', cancelled: 'cancelled',
    } as const;
    const SHOWN = {
      card: 'Card ending in 4207', wallet: 'Wallet', 'bank-transfer': 'Account ending in 0119',
      installments: 'Four payments', 'gift-card': 'Gift card',
    };`,
    begin: { reference: '`P-${10_400 + number}`', risk: '4' },
    settle: {
      settledAt:
        "item.settledAt ?? (item.status === 'paid' ? demo.at(0) : undefined)",
      refunded: "item.status === 'refunded' ? item.amount : item.refunded",
    },
    draft: {
      orderId: 'demo:4',
      payerId: 'demo:1',
      purpose: 'order',
      amount: { amount: 30, currency: 'EUR' },
      method: 'card',
      methodText: 'Card ending in 1111',
    },
  },
  payout: {
    make: `return count(80, (number) => {
      const seller = demo.world.sellers[number % 3 ? 0 : number % 60];
      const month = Math.ceil(number / 2);
      const orders = chance.between(2, 40);
      const isRecent = month < 2;
      return {
        id: \`demo:\${number}\`,
        status: isRecent ? chance.pick(['scheduled', 'held', 'sent'] as const) : chance.weighted({ paid: 20, failed: 1 }),
        reference: \`U-\${2_000 + number}\`,
        sellerId: seller.id,
        gross: demo.money(orders * chance.between(20, 160)),
        orders,
        accountText: \`Account ending in 0\${100 + (number % 9)}\`,
        speed: chance.happens(0.2) ? ('instant' as const) : ('standard' as const),
        from: demo.at(-month * 14 - 14),
        to: demo.at(-month * 14),
        createdAt: demo.at(-month * 14 + 2),
        arrivesAt: isRecent ? demo.at(2) : undefined,
      };
    });`,
    begin: { reference: '`U-${2_000 + number}`', orders: '1' },
    settleBefore: `const fees = demo.money(item.gross.amount * FEE);`,
    top: `/** What the marketplace keeps of every sale. */
const FEE = 0.06;`,
    settle: {
      fees: 'fees',
      amount: 'demo.money(item.gross.amount - fees.amount)',
    },
    draft: {
      sellerId: 'demo:1',
      gross: { amount: 100, currency: 'EUR' },
      accountText: 'Account ending in 0101',
      speed: 'standard',
      from: '2026-02-01T00:00:00Z',
      to: '2026-02-28T00:00:00Z',
    },
    expects: {
      fees: { amount: 6, currency: 'EUR' },
      amount: { amount: 94, currency: 'EUR' },
    },
  },
  invoice: {
    make: `return demo.world.orders.slice(0, 90).map((order, index) => {
      const isPaid = !['placed', 'cancelled'].includes(order.status);
      const issued = (Date.parse(order.placedAt) - demo.now().getTime()) / 86_400_000;
      return {
        id: \`demo:\${index + 1}\`,
        status: isPaid ? ('paid' as const) : order.status === 'cancelled' ? ('cancelled' as const) : ('open' as const),
        number: \`I-\${order.number.slice(2)}\`,
        orderId: order.id,
        issuer: demo.nameOf('seller', order.sellerId),
        recipient: demo.nameOf('user', order.buyerId),
        kind: 'purchase' as const,
        lines: [
          ...order.lines.map(({ listing, quantity }) => ({ text: listing.title, quantity, price: listing.price })),
          ...(order.delivery.amount ? [{ text: 'Delivery', quantity: 1, price: order.delivery }] : []),
        ],
        taxRate: 20,
        issuedAt: order.placedAt,
        dueAt: demo.at(issued + 14),
        paidAt: isPaid ? order.placedAt : undefined,
      };
    });`,
    begin: { number: '`I-${10_400 + number}`' },
    settleBefore: `const total = item.lines.reduce((sum, { price, quantity }) => sum + price.amount * quantity, 0);
      const net = total / (1 + item.taxRate / 100);`,
    settle: {
      net: 'demo.money(net)',
      tax: 'demo.money(total - net)',
      total: 'demo.money(total)',
      paidAt:
        "item.paidAt ?? (item.status === 'paid' ? demo.at(0) : undefined)",
    },
    draft: {
      issuer: 'Harbour Supply',
      recipient: 'Ada Field',
      kind: 'purchase',
      lines: [
        { text: 'Oars', quantity: 2, price: { amount: 60, currency: 'EUR' } },
      ],
      taxRate: 20,
      dueAt: '2026-03-23T12:00:00Z',
    },
    expects: {
      net: { amount: 100, currency: 'EUR' },
      tax: { amount: 20, currency: 'EUR' },
    },
  },
  claim: {
    make: `const orders = demo.world.orders.filter(({ status }) => status !== 'placed' && status !== 'cancelled');
    return count(70, (number) => {
      const order = orders[(number * 3) % orders.length];
      const [subject, description, reason, wish] = PROBLEMS[number % PROBLEMS.length];
      const status = chance.weighted({ open: 2, 'waiting-for-seller': 3, 'waiting-for-buyer': 2, escalated: 1, decided: 5, withdrawn: 1 });
      const isDecided = status === 'decided';
      return {
        id: \`demo:\${number}\`,
        status,
        subject,
        description,
        reason,
        wish,
        orderId: order.id,
        openedById: order.buyerId,
        amount: wish === 'partial-refund' ? demo.money(order.total.amount / 4) : order.total,
        evidence: reason === 'damaged' ? order.lines[0].listing.pictures.slice(1, 3) : [],
        decision: isDecided ? 'The buyer gets the money back and sends it back within a week.' : undefined,
        openedAt: demo.at(isDecided ? -chance.between(8, 90) : -chance.between(0, 6)),
        answerBy: demo.at(isDecided ? -5 : chance.between(-1, 5)),
      };
    });`,
    before: `const PROBLEMS = [
      ['It never arrived', 'The parcel was expected last week. Nobody knows where it is.', 'not-arrived', 'refund'],
      ['A corner is broken', 'The box was dented and one corner came off.', 'damaged', 'partial-refund'],
      ['Not what I ordered', 'It is a different colour and a size smaller.', 'not-as-described', 'replacement'],
      ['It stopped working', 'It worked for two days. Now nothing happens any more.', 'damaged', 'repair'],
      ['I don’t need it any more', 'It is still packed.', 'changed-mind', 'refund'],
    ] as const;`,
    draft: {
      subject: 'It sinks',
      description: 'Slowly.',
      reason: 'not-as-described',
      wish: 'refund',
      orderId: 'demo:4',
      openedById: 'demo:1',
      amount: { amount: 30, currency: 'EUR' },
      evidence: [],
      answerBy: '2026-03-14T12:00:00Z',
    },
  },
  promotion: {
    make: `return demo.world.promotions.map(({ id, name }, index) => {
      const kind = chance.weighted({ percentage: 4, amount: 3, 'free-delivery': 2, bundle: 1, reward: 1 });
      const status = chance.weighted({ active: 6, planned: 2, paused: 1, ended: 2, draft: 1 });
      return {
        id,
        name,
        status,
        // The market itself gives every fifth, and the seller people sign in as most of the others.
        sellerId: index % 5 === 4 ? undefined : demo.world.sellers[index % 3 ? 0 : index].id,
        kind,
        code: chance.happens(0.7) ? \`\${name.replace(/[^A-Za-z]/g, '').slice(0, 6).toUpperCase()}\${10 + index}\` : undefined,
        percentage: kind === 'percentage' ? chance.between(1, 6) * 5 : undefined,
        amount: kind === 'amount' || kind === 'reward' ? demo.money(chance.between(1, 6) * 5) : undefined,
        minimum: chance.happens(0.5) ? demo.money(chance.between(2, 10) * 10) : undefined,
        terms: 'Once per person. Can’t be combined.',
        used: status === 'planned' || status === 'draft' ? 0 : chance.between(0, 390),
        limit: chance.happens(0.5) ? chance.between(4, 10) * 100 : undefined,
        startsAt: demo.at(status === 'planned' || status === 'draft' ? chance.between(1, 9) : -chance.between(20, 60)),
        endsAt: demo.at(status === 'ended' ? -chance.between(1, 15) : chance.between(11, 60)),
      };
    });`,
    draft: {
      name: 'Pier party',
      kind: 'percentage',
      percentage: 10,
      startsAt: '2026-03-10T00:00:00Z',
      endsAt: '2026-03-20T00:00:00Z',
    },
  },
  campaign: {
    make: `return count(60, (number) => {
      const seller = demo.world.sellers[number % 3 ? 0 : number - 1];
      const own = demo.world.listings.filter(({ sellerId }) => sellerId === seller.id);
      const listings = chance.some(own.length ? own : demo.world.listings, 3);
      const status = chance.weighted({ running: 6, paused: 2, ended: 4, review: 1, draft: 1, rejected: 1 });
      const hasRun = ['running', 'paused', 'ended'].includes(status);
      const budget = chance.between(2, 60) * 50;
      const impressions = hasRun ? Math.round(chance.mostlyLow(800, 90_000)) : 0;
      const clicks = Math.round(impressions * (0.008 + chance.next() * 0.03));
      return {
        id: \`demo:\${number}\`,
        name: \`\${chance.pick(NAMES)}: \${listings[0].title}\`,
        status,
        advertiserId: seller.id,
        goal: chance.pick(['views', 'sales', 'messages', 'awareness'] as const),
        placement: chance.pick(['search-results', 'home', 'listing-page', 'email'] as const),
        listingIds: listings.map(({ id }) => id),
        promotionId: chance.happens(0.2) ? \`demo:\${chance.between(1, 60)}\` : undefined,
        picture: listings[0].pictures[0],
        audience: chance.pick(['Everybody', 'People nearby', 'Who looked at it before', 'New members']),
        budget: demo.money(budget),
        spent: demo.money(hasRun ? (status === 'ended' ? budget : budget * chance.next()) : 0),
        impressions,
        clicks,
        sales: Math.round(clicks * 0.04),
        startsAt: demo.at(hasRun ? -chance.between(15, 60) : chance.between(1, 10)),
        endsAt: demo.at(status === 'ended' ? -chance.between(1, 14) : chance.between(11, 60)),
      };
    });`,
    before: `const NAMES = ['Spring', 'Clear out', 'New arrivals', 'Weekend', 'Last chance'];`,
    begin: { spent: 'demo.money(0)' },
    draft: {
      name: 'Boats ahoy',
      advertiserId: 'demo:1',
      goal: 'views',
      placement: 'home',
      listingIds: ['demo:1'],
      audience: 'Everybody',
      budget: { amount: 100, currency: 'EUR' },
      startsAt: '2026-03-10T00:00:00Z',
    },
  },
  conversation: {
    make: `return demo.world.conversations.map(({ id, name: subject }, index) => {
      // The seller and the buyer people sign in as know each other best.
      const listing = index % 4 ? chance.pick(demo.world.listings) : demo.world.listings[index % 180];
      const sellerUser = demo.world.sellers.find((seller) => seller.id === listing.sellerId)?.userId ?? 'demo:2';
      const somebody = demo.world.somebody(chance).id;
      const kind = chance.weighted({ private: 12, support: 2, assistant: 1, forum: 1 });
      const withId = kind === 'support' ? 'demo:3' : sellerUser;
      const startedById = somebody === withId ? 'demo:1' : somebody;
      const days = chance.mostlyLow(0.05, 20);
      const length = chance.between(1, SAID.length);
      const messages = SAID.slice(0, length).map((text, step) => ({
        id: String(step + 1),
        authorId: step % 2 ? withId : startedById,
        authorName: demo.nameOf('user', step % 2 ? withId : startedById),
        text,
        sentAt: demo.at(-days - (length - 1 - step) * 0.2),
      }));
      return {
        id,
        subject,
        status: chance.weighted({ open: 10, archived: 2, blocked: 1 }),
        startedById,
        withId,
        listingId: kind === 'private' ? listing.id : undefined,
        kind,
        messages,
        unread: chance.happens(0.4) ? chance.between(1, 3) : 0,
      };
    });`,
    before: `const SAID = [
      'Hello! Is it still available?',
      'Yes, it is. Would you like to see it?',
      'Friday after five would be perfect.',
      'Great, see you then. It is the green door.',
      'Thank you, I am looking forward to it.',
    ];`,
    settle: { lastMessageAt: 'item.messages.at(-1)?.sentAt ?? demo.at(0)' },
    draft: {
      subject: 'About the boat',
      startedById: 'demo:1',
      withId: 'demo:2',
      kind: 'private',
      messages: [
        {
          id: '1',
          authorId: 'demo:1',
          authorName: '',
          text: 'Does it float?',
          sentAt: '2026-03-09T11:00:00Z',
        },
      ],
    },
    expects: { lastMessageAt: '2026-03-09T11:00:00Z' },
  },
  notification: {
    make: `return count(100, (number) => {
      const [title, text, topic, tone, link] = NEWS[number % NEWS.length];
      const days = chance.mostlyLow(0.02, 40);
      const status = days < 3 ? chance.weighted({ unread: 3, read: 1 }) : chance.weighted({ read: 5, archived: 1, unread: 1 });
      return {
        id: \`demo:\${number}\`,
        title,
        text,
        topic,
        tone,
        link,
        status,
        // Most of them for the three people somebody can sign in as.
        recipientId: chance.happens(0.7) ? \`demo:\${chance.between(1, 3)}\` : demo.world.somebody(chance).id,
        channel: chance.weighted({ inbox: 6, email: 2, push: 1, 'text-message': 1 }),
        sentAt: demo.at(-days),
        readAt: status === 'unread' ? undefined : demo.at(-days * 0.8),
      };
    });`,
    before: `const NEWS = [
      ['Your offer was accepted', 'You have 48 hours to pay.', 'offer.accepted', 'success', 'purchase/offers/my-offers'],
      ['The price went down', 'Something you saved costs less now.', 'listing.price-dropped', 'neutral', 'discovery/saved'],
      ['Your parcel arrives today', 'Somebody should be at home.', 'order.shipped', 'neutral', 'orders/history'],
      ['Somebody bids more than you', 'You have until tonight.', 'bid.outbid', 'warning', 'purchase/auctions/my-bids'],
      ['A new message', 'It is about something you sell.', 'message.received', 'neutral', 'communication/messages'],
      ['Your payment didn’t work', 'Try another card, we keep it for a day.', 'payment.failed', 'danger', 'purchase/payments'],
      ['Somebody wrote a review', 'Say thank you, or set something straight.', 'review.published', 'success', 'selling/reputation'],
    ] as const;`,
    settle: {
      readAt:
        "item.readAt ?? (item.status === 'read' ? demo.at(0) : undefined)",
    },
    draft: {
      title: 'High tide',
      text: 'Pull up the boat.',
      topic: 'tide.high',
      recipientId: 'demo:1',
      tone: 'warning',
      channel: 'inbox',
    },
  },
  'abuse-report': {
    make: `return count(70, (number) => {
      const [subjectText, subject, reason, description, priority] = CASES[number % CASES.length];
      const status = chance.weighted({ open: 4, investigating: 3, 'action-taken': 3, dismissed: 2 });
      const isDone = status === 'action-taken' || status === 'dismissed';
      return {
        id: \`demo:\${number}\`,
        status,
        subjectText,
        subject,
        reason,
        description,
        priority,
        listingId: subject === 'listing' ? chance.pick(demo.world.listings).id : undefined,
        reportedUserId: subject === 'listing' ? undefined : \`demo:\${chance.between(4, 80)}\`,
        reportedById: demo.world.somebody(chance).id,
        handledById: status === 'open' ? undefined : 'demo:3',
        decision: isDone ? (status === 'dismissed' ? 'Nothing wrong with it.' : 'It was taken down, and the person was told why.') : undefined,
        reportedAt: demo.at(isDone ? -chance.between(3, 60) : -chance.mostlyLow(0.1, 5)),
      };
    });`,
    before: `const CASES = [
      ['A listing with copied pictures', 'listing', 'fraud', 'The same pictures are on three other listings.', 'high'],
      ['A person who asks for money outside', 'person', 'fraud', 'They want to be paid by gift card.', 'high'],
      ['A listing in the wrong place', 'listing', 'wrong-information', 'This is not what the category is for.', 'low'],
      ['An insulting message', 'message', 'offensive', 'They got angry when I said no.', 'normal'],
      ['The same review ten times', 'review', 'spam', 'Word for word the same, for ten different things.', 'normal'],
      ['Something nobody may sell here', 'listing', 'prohibited', 'I think this needs a licence.', 'high'],
    ] as const;`,
    draft: {
      subjectText: 'A boat that isn’t one',
      subject: 'listing',
      listingId: 'demo:4',
      reason: 'wrong-information',
      description: 'It is a bathtub.',
      reportedById: 'demo:1',
      priority: 'low',
    },
  },
  case: {
    make: `return count(80, (number) => {
      const [subject, text, topic] = ASKED[number % ASKED.length];
      const status = chance.weighted({ new: 3, open: 4, waiting: 3, solved: 4, closed: 3 });
      const isDone = status === 'solved' || status === 'closed';
      const opened = isDone ? chance.between(5, 90) : chance.mostlyLow(0.1, 5);
      return {
        id: \`demo:\${number}\`,
        status,
        number: \`C-\${500 + number}\`,
        subject,
        text,
        topic,
        priority: chance.weighted({ normal: 6, low: 2, urgent: 1 }),
        openedById: demo.world.somebody(chance).id,
        assigneeId: status === 'new' ? undefined : chance.pick(['demo:3', 'demo:27', 'demo:54']),
        conversationId: chance.happens(0.5) ? \`demo:\${number}\` : undefined,
        satisfaction: isDone && chance.happens(0.6) ? chance.between(2, 5) : undefined,
        openedAt: demo.at(-opened),
        updatedAt: demo.at(-opened * chance.next()),
        answerBy: isDone ? undefined : demo.at(2 - opened),
      };
    });`,
    before: `const ASKED = [
      ['I can’t sign in', 'I tried it twice and get the same message.', 'account'],
      ['Where is my refund?', 'It was announced last week, but nothing arrived.', 'payment'],
      ['How do I change my address?', 'I moved, and the next parcel should go to the new place.', 'account'],
      ['My order is stuck', 'It says "being prepared" since Monday.', 'order'],
      ['My listing isn’t shown', 'I published it yesterday and can’t find it.', 'listing'],
      ['Can I get an invoice for a company?', 'The name on it has to be a different one.', 'other'],
    ] as const;`,
    begin: { number: '`C-${500 + number}`' },
    draft: {
      subject: 'My boat is gone',
      text: 'It was there this morning.',
      topic: 'other',
      priority: 'urgent',
      openedById: 'demo:1',
    },
  },
  'source-connection': {
    make: `return count(60, (number) => {
      const [name, source, provides, schedule] = KNOWN[(number - 1) % KNOWN.length];
      const status = chance.weighted({ connected: 10, failing: 2, off: 1, setup: 1 });
      const isFailing = status === 'failing';
      return {
        id: \`demo:\${number}\`,
        name,
        source,
        status,
        provides,
        schedule,
        marketId: \`demo:\${Math.ceil(number / KNOWN.length)}\`,
        address: \`https://\${source}.invalid/api\`,
        keyHint: status === 'setup' ? undefined : \`Ends in \${chance.between(1_000, 9_999)}\`,
        items: status === 'setup' ? 0 : Math.round(chance.mostlyLow(40, 20_000)),
        successRate: isFailing ? chance.between(20, 80) : chance.between(97, 100),
        milliseconds: schedule === 'live' ? chance.between(40, 900) : chance.between(900, 1_800),
        lastError: isFailing ? chance.pick(['No answer in time', 'The key was refused', 'A file without a header']) : undefined,
        lastRunAt: status === 'setup' ? undefined : demo.at(-chance.next() * (schedule === 'nightly' ? 1 : 0.04)),
      };
    });`,
    before: `const KNOWN = [
      ['Our shop', 'commerce-platform', ['listing', 'category', 'order'], 'live'],
      ['Nightly file', 'dealer-feed', ['listing', 'seller'], 'nightly'],
      ['Payments', 'payment-provider', ['payment', 'payout', 'invoice'], 'live'],
      ['Parcels', 'shipping-provider', ['shipment'], 'hourly'],
      ['Reviews', 'review-provider', ['review', 'question'], 'hourly'],
      ['Help desk', 'support-tool', ['case', 'conversation'], 'live'],
    ] as const;`,
    draft: {
      name: 'Tide tables',
      source: 'content-system',
      marketId: 'demo:1',
      provides: ['guide'],
      address: 'https://tides.invalid',
      schedule: 'nightly',
    },
  },
  quote: {
    make: `return count(70, (number) => {
      const [title, provider, kind, share, includes] = SERVICES[number % SERVICES.length];
      const listing = chance.pick(demo.world.listings);
      const isLoan = kind === 'loan';
      const months = isLoan ? chance.between(1, 6) * 12 : undefined;
      const interest = isLoan ? chance.between(19, 79) / 10 : undefined;
      const total = Math.max(40, listing.price.amount * share) * (1 + ((interest ?? 0) / 100) * ((months ?? 0) / 24));
      const status = chance.weighted({ offered: 5, requested: 2, accepted: 3, declined: 1, expired: 1 });
      const days = status === 'expired' ? chance.between(31, 60) : chance.mostlyLow(0.1, 20);
      return {
        id: \`demo:\${number}\`,
        title: months ? \`\${title} over \${months} months\` : title,
        provider,
        kind,
        status,
        customerId: demo.world.somebody(chance).id,
        listingId: listing.id,
        total: demo.money(total),
        monthly: months ? demo.money(total / months) : undefined,
        interest,
        months,
        includes: [...includes],
        conditions: isLoan ? 'Subject to a short check.' : undefined,
        createdAt: demo.at(-days),
        validUntil: demo.at(30 - days),
      };
    });`,
    before: `const SERVICES = [
      ['Loan', 'Fairlane Finance', 'loan', 0.8, ['Pay back early for free']],
      ['Full cover', 'Calm Cover', 'insurance', 0.04, ['Theft', 'Breakage', 'Cancel any time']],
      ['Door to door', 'Heavy Haul', 'transport', 0.03, ['Pickup', 'Insurance']],
      ['Inspection on site', 'Tarnwick Institute', 'inspection', 0.02, ['A written report', 'Pictures']],
      ['What it is worth', 'Quillstone Values', 'valuation', 0.01, ['A written report']],
      ['All the paperwork', 'Marrowby Desk', 'paperwork', 0.01, ['Forms', 'Fees']],
    ] as const;`,
    draft: {
      title: 'Cover against storms',
      provider: 'Calm Cover',
      kind: 'insurance',
      customerId: 'demo:1',
      total: { amount: 60, currency: 'EUR' },
      includes: ['Wind'],
      validUntil: '2026-04-01T00:00:00Z',
    },
  },

  ...COMPANY_DEMO_ENTITIES,
  ...EVENTS_DEMO_ENTITIES,
  ...MARKETING_DEMO_ENTITIES,
  ...CONTENT_DEMO_ENTITIES,
  ...PLATFORM_DEMO_ENTITIES,
  ...FINANCE_AUCTION_DEMO_ENTITIES,
  ...FLEET_STAFF_DEMO_ENTITIES,
  ...PLANNED_DEMO_ENTITIES,
};
