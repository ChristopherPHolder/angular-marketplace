import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createCommercePlatformConnection } from '@marketplace/sources/commerce-platform/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createCommercePlatformUserSource } from './create-commerce-platform-user-source';
import { fromUser, toUser } from './to-user';

const theirs = {
  id: '7',
  status: 'INVITED',
  full_name: 'Ada Field',
  email: 'ada@mail.invalid',
  phone: '+00 555 0101',
  avatar: {
    url: '/pictures/7.jpg',
    alt_text: 'From the front',
    dimensions: [960, 720],
  },
  role: 'SELLER',
  city: 'Eastmere',
  locale: 'en',
  note: 'Collects old maps and answers within a day.',
  verified_email: true,
  orders_count: 1,
  created_at: '2026-03-09T00:00:00.000Z',
  last_login_at: '2026-03-09T00:00:00.000Z',
} as const;
const ours = {
  id: 'commerce-platform:7',
  status: 'invited',
  name: 'Ada Field',
  email: 'ada@mail.invalid',
  phone: '+00 555 0101',
  picture: {
    src: '/pictures/7.jpg',
    alt: 'From the front',
    width: 960,
    height: 720,
  },
  role: 'seller',
  city: 'Eastmere',
  language: 'en',
  about: 'Collects old maps and answers within a day.',
  verified: true,
  purchases: 1,
  joinedAt: '2026-03-09T00:00:00.000Z',
  lastSeenAt: '2026-03-09T00:00:00.000Z',
} as const;

describe(toUser, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toUser(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toUser({ ...theirs, status: 'brand-new' }).status).toBe('active');
  });
});

describe(fromUser, () => {
  it('leaves out what they decide themselves', () => {
    expect(fromUser(ours)).toEqual({
      status: 'INVITED',
      full_name: 'Ada Field',
      email: 'ada@mail.invalid',
      phone: '+00 555 0101',
      avatar: {
        url: '/pictures/7.jpg',
        alt_text: 'From the front',
        dimensions: [960, 720],
      },
      role: 'SELLER',
      city: 'Eastmere',
      locale: 'en',
      note: 'Collects old maps and answers within a day.',
    });
  });
});

describe(createCommercePlatformUserSource, () => {
  it('has what is there, under ids that name the source', async () => {
    const { items, total } = await setup().list({ pageSize: 100 });

    expect(total).toBeGreaterThan(4);
    expect(
      items.filter(({ id }) => !id.startsWith('commerce-platform:')),
    ).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const source = setup();
    const {
      items: [first, second],
    } = await source.list();

    const found = await source.find([
      second.id,
      'commerce-platform:nothing',
      first.id,
    ]);

    expect(found).toEqual([second, first]);
  });

  it('makes one that can be found afterwards', async () => {
    const source = setup();

    const made = await source.create({
      status: 'invited',
      name: 'Ada Field',
      email: 'ada@mail.invalid',
      phone: '+00 555 0101',
      picture: {
        src: '/pictures/7.jpg',
        alt: 'From the front',
        width: 960,
        height: 720,
      },
      role: 'seller',
      city: 'Eastmere',
      language: 'en',
      about: 'Collects old maps and answers within a day.',
    });

    expect(made.id).toMatch(/^commerce-platform:/);
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('dates a new one today, however long the server runs already', async () => {
    const clock = fixedClock();
    const source = setup(clock.now);
    clock.advance({ days: 3 });

    const { joinedAt } = await source.create({
      status: 'invited',
      name: 'Ada Field',
      email: 'ada@mail.invalid',
      phone: '+00 555 0101',
      picture: {
        src: '/pictures/7.jpg',
        alt: 'From the front',
        width: 960,
        height: 720,
      },
      role: 'seller',
      city: 'Eastmere',
      language: 'en',
      about: 'Collects old maps and answers within a day.',
    });

    expect(joinedAt).toBe('2026-03-12T12:00:00.000Z');
  });

  it('changes one thing and keeps the rest', async () => {
    const source = setup();
    const {
      items: [before],
    } = await source.list();

    await source.change(before.id, { name: 'Something else' });

    expect(await source.find([before.id])).toEqual([
      { ...before, name: 'Something else' },
    ]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create({
      status: 'invited',
      name: 'Ada Field',
      email: 'ada@mail.invalid',
      phone: '+00 555 0101',
      picture: {
        src: '/pictures/7.jpg',
        alt: 'From the front',
        width: 960,
        height: 720,
      },
      role: 'seller',
      city: 'Eastmere',
      language: 'en',
      about: 'Collects old maps and answers within a day.',
    });

    await expect(
      source.change(id, { status: 'blocked' }),
    ).rejects.toMatchObject({ status: 409 });
  });

  it('says what it can’t do, and refuses it', async () => {
    const source = setup();

    expect(source.cannot).toEqual(['remove']);
    await expect(source.remove('commerce-platform:1')).rejects.toMatchObject({
      status: 405,
    });
  });
});

function setup(now = fixedClock().now) {
  const harbour = mergeConfiguration({
    market: 'harbour',
    catalog: {
      bicycle: {
        label: 'Bicycle',
        attributes: [
          { name: 'gears', label: 'Gears', type: 'number', required: true },
        ],
      },
    },
  });
  return createCommercePlatformUserSource(
    harbour,
    createCommercePlatformConnection({ now }),
  );
}
