import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createReviewProviderConnection } from '@marketplace/sources/review-provider/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createReviewProviderQuestionSource } from './create-review-provider-question-source';
import { fromQuestion, toQuestion } from './to-question';

const theirs = {
  id: '7',
  status: 'answered',
  body: 'Can I pick it up on a Sunday?',
  asker_ref: 'demo:7',
  asker_name: 'A name',
  product_ref: 'demo:7',
  product_name: 'A name',
  answer: 'Yes, just send a message first.',
  answerer_ref: 'demo:7',
  answerer_name: 'A name',
  helpful_votes: 1,
  asked_at: '2026-03-09T00:00:00.000Z',
  answered_at: '2026-03-09T00:00:00.000Z',
} as const;
const ours = {
  id: 'review-provider:7',
  status: 'answered',
  text: 'Can I pick it up on a Sunday?',
  askedById: 'demo:7',
  askedByName: 'A name',
  listingId: 'demo:7',
  listingName: 'A name',
  answer: 'Yes, just send a message first.',
  answeredById: 'demo:7',
  answeredByName: 'A name',
  helpful: 1,
  askedAt: '2026-03-09T00:00:00.000Z',
  answeredAt: '2026-03-09T00:00:00.000Z',
} as const;

describe(toQuestion, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toQuestion(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toQuestion({ ...theirs, status: 'brand-new' }).status).toBe('open');
  });
});

describe(fromQuestion, () => {
  it('leaves out what they decide themselves', () => {
    expect(fromQuestion(ours)).toEqual({
      status: 'answered',
      body: 'Can I pick it up on a Sunday?',
      asker_ref: 'demo:7',
      product_ref: 'demo:7',
      answer: 'Yes, just send a message first.',
      answerer_ref: 'demo:7',
    });
  });
});

describe(createReviewProviderQuestionSource, () => {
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
      status: 'answered',
      text: 'Can I pick it up on a Sunday?',
      askedById: 'demo:7',
      listingId: 'demo:7',
      answer: 'Yes, just send a message first.',
      answeredById: 'demo:7',
    });

    expect(made.id).toMatch(/^review-provider:/);
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('dates a new one today, however long the server runs already', async () => {
    const clock = fixedClock();
    const source = setup(clock.now);
    clock.advance({ days: 3 });

    const { askedAt } = await source.create({
      status: 'answered',
      text: 'Can I pick it up on a Sunday?',
      askedById: 'demo:7',
      listingId: 'demo:7',
      answer: 'Yes, just send a message first.',
      answeredById: 'demo:7',
    });

    expect(askedAt).toBe('2026-03-12T12:00:00.000Z');
  });

  it('changes one thing and keeps the rest', async () => {
    const source = setup();
    const {
      items: [before],
    } = await source.list();

    await source.change(before.id, { text: 'Something else' });

    expect(await source.find([before.id])).toEqual([
      { ...before, text: 'Something else' },
    ]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create({
      status: 'answered',
      text: 'Can I pick it up on a Sunday?',
      askedById: 'demo:7',
      listingId: 'demo:7',
      answer: 'Yes, just send a message first.',
      answeredById: 'demo:7',
    });

    await expect(source.change(id, { status: 'open' })).rejects.toMatchObject({
      status: 409,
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
  return createReviewProviderQuestionSource(
    harbour,
    createReviewProviderConnection({ now }),
  );
}
