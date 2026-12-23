import { topicGroupOf } from './topic-groups';

describe(topicGroupOf, () => {
  it.each([
    ['order.shipped', 'orders'],
    ['listing.price-dropped', 'finds'],
    ['listing.published', 'shop'],
    ['session.new-device', 'safety'],
    ['tide.high', 'news'],
  ])('puts %s to the %s', (topic, group) => {
    expect(topicGroupOf(topic).name).toBe(group);
  });
});
