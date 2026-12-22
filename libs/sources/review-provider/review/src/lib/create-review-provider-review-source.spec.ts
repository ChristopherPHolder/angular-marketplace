import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createReviewProviderConnection } from '@marketplace/sources/review-provider/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createReviewProviderReviewSource } from './create-review-provider-review-source';
import { fromReview, toReview } from './to-review';

const theirs = {
  id: '7',
  status: 'public',
  score: 8,
  headline: 'Exactly as described',
  body: 'Quick answers, careful packing and no surprises.',
  reviewer_ref: 'demo:7',
  reviewer_name: 'A name',
  product_ref: 'demo:7',
  product_name: 'A name',
  merchant_ref: 'demo:7',
  merchant_name: 'A name',
  photos: ['/pictures/7.jpg'],
  verified_purchase: true,
  helpful_votes: 1,
  merchant_reply: 'Thank you! Enjoy it.',
  submitted_at: '2026-03-09T00:00:00.000Z',
} as const;
const ours = {
  id: 'review-provider:7',
  status: 'published',
  rating: 4,
  title: 'Exactly as described',
  text: 'Quick answers, careful packing and no surprises.',
  authorId: 'demo:7',
  authorName: 'A name',
  listingId: 'demo:7',
  listingName: 'A name',
  sellerId: 'demo:7',
  sellerName: 'A name',
  pictures: [{ src: '/pictures/7.jpg', alt: '', width: 960, height: 720 }],
  verified: true,
  helpful: 1,
  answer: 'Thank you! Enjoy it.',
  writtenAt: '2026-03-09T00:00:00.000Z',
} as const;

describe(toReview, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toReview(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toReview({ ...theirs, status: 'brand-new' }).status).toBe('pending');
  });
});

describe(fromReview, () => {
  it('leaves out what they decide themselves', () => {
    expect(fromReview(ours)).toEqual({
      status: 'public',
      score: 8,
      headline: 'Exactly as described',
      body: 'Quick answers, careful packing and no surprises.',
      reviewer_ref: 'demo:7',
      product_ref: 'demo:7',
      merchant_ref: 'demo:7',
      photos: ['/pictures/7.jpg'],
      merchant_reply: 'Thank you! Enjoy it.',
    });
  });
});

describe(createReviewProviderReviewSource, () => {
  it('has what is there, under ids that name the source', async () => {
    const { items, total } = await setup().list({ pageSize: 100 });

    expect(total).toBeGreaterThan(4);
    expect(
      items.filter(({ id }) => !id.startsWith('review-provider:')),
    ).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const source = setup();
    const {
      items: [first, second],
    } = await source.list();

    const found = await source.find([
      second.id,
      'review-provider:nothing',
      first.id,
    ]);

    expect(found).toEqual([second, first]);
  });

  it('makes one that can be found afterwards', async () => {
    const source = setup();

    const made = await source.create({
      status: 'published',
      rating: 4,
      title: 'Exactly as described',
      text: 'Quick answers, careful packing and no surprises.',
      authorId: 'demo:7',
      listingId: 'demo:7',
      sellerId: 'demo:7',
      pictures: [{ src: '/pictures/7.jpg', alt: '', width: 960, height: 720 }],
      answer: 'Thank you! Enjoy it.',
    });

    expect(made.id).toMatch(/^review-provider:/);
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('dates a new one today, however long the server runs already', async () => {
    const clock = fixedClock();
    const source = setup(clock.now);
    clock.advance({ days: 3 });

    const { writtenAt } = await source.create({
      status: 'published',
      rating: 4,
      title: 'Exactly as described',
      text: 'Quick answers, careful packing and no surprises.',
      authorId: 'demo:7',
      listingId: 'demo:7',
      sellerId: 'demo:7',
      pictures: [{ src: '/pictures/7.jpg', alt: '', width: 960, height: 720 }],
      answer: 'Thank you! Enjoy it.',
    });

    expect(writtenAt).toBe('2026-03-12T12:00:00.000Z');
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
      rating: 4,
      title: 'Exactly as described',
      text: 'Quick answers, careful packing and no surprises.',
      authorId: 'demo:7',
      listingId: 'demo:7',
      sellerId: 'demo:7',
      pictures: [{ src: '/pictures/7.jpg', alt: '', width: 960, height: 720 }],
      answer: 'Thank you! Enjoy it.',
    });

    await expect(
      source.change(id, { status: 'pending' }),
    ).rejects.toMatchObject({ status: 409 });
  });

  it('says what it can’t do, and refuses it', async () => {
    const source = setup();

    expect(source.cannot).toEqual(['remove']);
    await expect(source.remove('review-provider:1')).rejects.toMatchObject({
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
  return createReviewProviderReviewSource(
    harbour,
    createReviewProviderConnection({ now }),
  );
}
