/** What the widgets of the community show. */
import { collection } from '../../families/collection.mjs';
import { spotlight } from '../../families/telling.mjs';

const stories = collection({
  entity: 'guide',
  doc: 'What members have written lately, as a strip to look through.',
  title: 'Stories from members',
  empty: 'There are no stories yet',
  sort: '-publishedAt',
  filters: "status: 'published'",
  count: 8,
  arrangements: { circles: 'carousel', cards: 'grid' },
  designs: {
    circles: {
      doc: 'Round covers beside each other, to swipe through.',
      template: `<ul>
  @for (item of guides(); track item.id) {
    <li>
      <a [coreMarketLink]="'discovery/guides/guide/' + item.id">
        <ds-image ratio="1 / 1" [src]="item.cover?.src" alt="" />
        <span>{{ item.title }}</span>
      </a>
    </li>
  }
</ul>`,
      styles: `ul { display: flex; gap: calc(var(--space) * 4); overflow-x: auto; margin: 0; padding: 0; list-style: none; }
li { flex: 0 0 6rem; }
a { display: grid; gap: calc(var(--space) * 2); color: inherit; text-align: center; text-decoration: none; }
ds-image { overflow: hidden; border-radius: 50%; border: 2px solid var(--color-primary); }
span { display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2; font-size: 0.875rem; }`,
    },
  },
});

export default {
  'forums/latest-threads': collection({
    entity: 'conversation',
    doc: 'What people are talking about right now.',
    title: 'Latest in the forums',
    empty: 'Nobody has started a thread yet',
    sort: '-lastMessageAt',
    count: 4,
  }),
  'groups/group-card': spotlight({
    entity: 'user',
    doc: 'Who joined a group last, as a way into it.',
    title: 'New in the group',
    empty: 'Nobody has joined yet',
    filters: "status: 'active'",
    sort: '-joinedAt',
    with: "status: 'active'",
    picture: 'one().picture?.src',
    words: "{{ one().about ?? '' }}",
    path: 'community/groups',
    linkLabel: 'See all groups',
  }),
  'stories/story-strip': stories,
  'members/member-card': spotlight({
    entity: 'user',
    doc: 'One member, with what they say about themselves.',
    title: 'Meet a member',
    empty: 'There are no members yet',
    filters: "status: 'active'",
    sort: 'name',
    with: "status: 'active'",
    picture: 'one().picture?.src',
    words: "{{ one().about ?? '' }}",
    small: "{{ one().city ?? '' }}",
    linkLabel: 'See the profile',
  }),
  'experts/expert-answer': spotlight({
    entity: 'question',
    doc: 'A question an expert has answered, for people who wonder the same.',
    title: 'An expert answers',
    empty: 'No question has been answered yet',
    filters: "status: 'answered'",
    with: "status: 'answered', answer: 'Yes, if you keep it dry.'",
    words: "{{ one().answer ?? '' }}",
    small: "{{ one().answeredByName ?? '' }}",
    path: 'community/experts/ask-an-expert',
    linkLabel: 'Ask your own',
  }),
};
