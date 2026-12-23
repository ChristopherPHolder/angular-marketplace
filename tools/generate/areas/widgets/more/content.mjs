/** `content`: what waits for the people who write for a market. */
import { collection } from '../../families/collection.mjs';
import { match } from '../../families/numbers.mjs';

export default {
  'home/waiting-for-me': collection({
    entity: 'task',
    doc: 'What waits for whoever writes here.',
    title: 'Waiting for me',
    empty: 'Nothing waits for you',
    filters: "status: 'open'",
    with: "status: 'open'",
  }),
  'forms/form-answers-today': collection({
    entity: 'form-answer',
    doc: 'What people sent through the forms lately.',
    title: 'Latest answers',
    empty: 'No answers yet',
    sort: '-sentAt',
  }),
  'social-posts/next-posts': collection({
    entity: 'article',
    doc: 'The pieces to be posted next.',
    title: 'Next to post',
    empty: 'Nothing is scheduled',
    sort: '-updatedAt',
    filters: "status: 'scheduled'",
    with: "status: 'scheduled'",
  }),
  'calendar/published-this-week': collection({
    entity: 'article',
    doc: 'What went out lately.',
    title: 'Just published',
    empty: 'Nothing went out lately',
    sort: '-publishedAt',
    filters: "status: 'published'",
    with: "status: 'published'",
  }),
  'approvals/content-to-approve': collection({
    entity: 'task',
    doc: 'What waits for a yes before it goes out.',
    title: 'To approve',
    empty: 'Nothing waits for approval',
    filters: "status: 'waiting'",
    with: "status: 'waiting'",
  }),
  'search-engines/search-engine-score': match({
    doc: 'How easy the content is to find with a search engine.',
    title: 'Search engine score',
    rows: [
      'Titles | 85 | Most are short and clear',
      'Descriptions | 60 | Some are missing',
      'Pictures | 75 | Most have a description',
      'Links | 80 | Few lead nowhere',
    ],
  }),
};
