import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createContentSystemConnection } from '@marketplace/sources/content-system/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createContentSystemGuideSource } from './create-content-system-guide-source';
import { fromGuide, toGuide } from './to-guide';

const theirs = {
  id: '7',
  status: 'live',
  headline: { en: 'What to check before you buy' },
  teaser: { en: 'Ten minutes that save you a lot of trouble.' },
  blocks: [
    {
      heading: 'Before you start',
      body: 'Take your time and write down what matters to you.',
    },
  ],
  heroImage: '/pictures/7.jpg',
  channel: 'Buying',
  contentType: 'checklist',
  byline: 'Noor Vale',
  readingTime: 3,
  eventDate: '2026-03-09T00:00:00.000Z',
  venue: 'Eastmere Hall',
  pageViews: 31,
  publishDate: '2026-03-09T00:00:00.000Z',
} as const;
const ours = {
  id: 'content-system:7',
  status: 'published',
  title: 'What to check before you buy',
  summary: 'Ten minutes that save you a lot of trouble.',
  sections: [
    {
      heading: 'Before you start',
      text: 'Take your time and write down what matters to you.',
    },
  ],
  cover: { src: '/pictures/7.jpg', alt: '', width: 960, height: 720 },
  topic: 'Buying',
  kind: 'checklist',
  authorName: 'Noor Vale',
  minutes: 3,
  startsAt: '2026-03-09T00:00:00.000Z',
  place: 'Eastmere Hall',
  views: 31,
  publishedAt: '2026-03-09T00:00:00.000Z',
} as const;

describe(toGuide, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toGuide(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toGuide({ ...theirs, status: 'brand-new' }).status).toBe('draft');
  });
});

describe(fromGuide, () => {
  it('leaves out what they decide themselves', () => {
    expect(fromGuide(ours)).toEqual({
      status: 'live',
      headline: { en: 'What to check before you buy' },
      teaser: { en: 'Ten minutes that save you a lot of trouble.' },
      blocks: [
        {
          heading: 'Before you start',
          body: 'Take your time and write down what matters to you.',
        },
      ],
      heroImage: '/pictures/7.jpg',
      channel: 'Buying',
      contentType: 'checklist',
      byline: 'Noor Vale',
      readingTime: 3,
      eventDate: '2026-03-09T00:00:00.000Z',
      venue: 'Eastmere Hall',
    });
  });
});

describe(createContentSystemGuideSource, () => {
  it('has what is there, under ids that name the source', async () => {
    const { items, total } = await setup().list({ pageSize: 100 });

    expect(total).toBeGreaterThan(4);
    expect(items.filter(({ id }) => !id.startsWith('content-system:'))).toEqual(
      [],
    );
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const source = setup();
    const {
      items: [first, second],
    } = await source.list();

    const found = await source.find([
      second.id,
      'content-system:nothing',
      first.id,
    ]);

    expect(found).toEqual([second, first]);
  });

  it('makes one that can be found afterwards', async () => {
    const source = setup();

    const made = await source.create({
      status: 'published',
      title: 'What to check before you buy',
      summary: 'Ten minutes that save you a lot of trouble.',
      sections: [
        {
          heading: 'Before you start',
          text: 'Take your time and write down what matters to you.',
        },
      ],
      cover: { src: '/pictures/7.jpg', alt: '', width: 960, height: 720 },
      topic: 'Buying',
      kind: 'checklist',
      authorName: 'Noor Vale',
      minutes: 3,
      startsAt: '2026-03-09T00:00:00.000Z',
      place: 'Eastmere Hall',
    });

    expect(made.id).toMatch(/^content-system:/);
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('changes one thing and keeps the rest', async () => {
    const source = setup();
    const {
      items: [before],
    } = await source.list();

    await source.change(before.id, { title: 'Something else' });

    expect(await source.find([before.id])).toEqual([
      { ...before, title: 'Something else' },
    ]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create({
      status: 'published',
      title: 'What to check before you buy',
      summary: 'Ten minutes that save you a lot of trouble.',
      sections: [
        {
          heading: 'Before you start',
          text: 'Take your time and write down what matters to you.',
        },
      ],
      cover: { src: '/pictures/7.jpg', alt: '', width: 960, height: 720 },
      topic: 'Buying',
      kind: 'checklist',
      authorName: 'Noor Vale',
      minutes: 3,
      startsAt: '2026-03-09T00:00:00.000Z',
      place: 'Eastmere Hall',
    });

    await expect(source.change(id, { status: 'draft' })).rejects.toMatchObject({
      status: 409,
    });
  });
});

function setup() {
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
  return createContentSystemGuideSource(
    harbour,
    createContentSystemConnection({ now: fixedClock().now }),
  );
}
