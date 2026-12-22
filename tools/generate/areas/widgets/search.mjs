/** What the widgets show that help people find something specific. */
import { check, form } from '../families/asking.mjs';
import { finder } from '../families/choosing.mjs';
import { collection } from '../families/collection.mjs';
import { map } from '../families/seeing.mjs';
import { action } from '../families/telling.mjs';
import {
  activeFilters,
  filterPanel,
  priceHistogram,
  quickFilters,
} from './own/search-filters.mjs';
import {
  recentSearches,
  searchBar,
  spellingCorrection,
  suggestions,
} from './own/search-query.mjs';
import {
  groupedResults,
  noResults,
  resultCalendar,
  resultComparison,
  resultGallery,
  resultGrid,
  resultList,
  resultMap,
  sortMenu,
} from './own/search-results.mjs';

/** Listings on a map, each where it is. */
const LISTINGS_THERE = {
  entity: 'listing',
  label: 'one.title',
  note: 'one.location.city',
  coordinates: 'one.location.coordinates',
  with: "status: 'live'",
  first: 'listingMother.list(1)[0].title',
};

export const SEARCH = {
  'results/result-list': resultList,
  'results/result-map': resultMap,
  'results/result-gallery': resultGallery,
  'results/sort-menu': sortMenu,
  'results/result-grid': resultGrid,
  'results/result-calendar': resultCalendar,
  'results/result-comparison': resultComparison,
  'results/grouped-results': groupedResults,
  'results/no-results': noResults,

  'query/search-bar': searchBar,
  'query/suggestions': suggestions,
  'query/recent-searches': recentSearches,
  'query/spelling-correction': spellingCorrection,

  'filters/filter-panel': filterPanel,
  'filters/active-filters': activeFilters,
  'filters/quick-filters': quickFilters,
  'filters/price-histogram': priceHistogram,

  'map-search/draw-an-area': map({
    doc: 'What there is on a map, with the way to one where people draw their own area.',
    title: 'Look where you want to be',
    empty: 'There is nothing on the map right now',
    path: 'listing/details',
    from: {
      ...LISTINGS_THERE,
      request:
        "{ sort: '-publishedAt', filters: { status: 'live' }, pageSize: this.options.count }",
    },
    all: {
      path: 'search/map-search/search-on-a-map',
      label: 'Choose your own area',
    },
  }),
  'map-search/nearby-listings': map({
    doc: 'What is offered around, the most wanted first.',
    title: 'Around here',
    empty: 'There is nothing around here yet',
    path: 'listing/details',
    from: {
      ...LISTINGS_THERE,
      request:
        "{ sort: '-favorites', filters: { status: 'live' }, pageSize: this.options.count }",
      with: "status: 'live', favorites: 7",
    },
  }),
  'map-search/location-picker': map({
    doc: 'The places somebody uses most, to look from there.',
    title: 'Look around one of your places',
    empty: 'Save an address, and you can look from there',
    from: {
      entity: 'address',
      label: 'one.city',
      note: 'one.street',
      coordinates: 'one.coordinates',
      request: '{ pageSize: this.options.count }',
      with: 'coordinates: { latitude: 41.2, longitude: -30.4 }',
      first: 'addressMother.list(1)[0].city',
    },
  }),

  'photo-search/photo-search-button': action({
    doc: 'Looks for something with a picture of it, for when words are missing.',
    icon: 'camera',
    label: 'Search with a photo',
    text: 'Take a picture of what you like, and we look for something like it.',
    path: 'search/photo-search/search-by-photo',
    about: null,
  }),
  'voice-search/voice-search-button': action({
    doc: 'Listens to what somebody is looking for. For full hands and small keyboards.',
    icon: 'mic',
    label: 'Say what you’re looking for',
    text: 'Press, and talk. Nothing is kept but the words.',
    about: null,
    injects: `  private readonly market = inject(MarketStore);
  private readonly router = inject(Router);`,
    run: `{
      const words = await this.store.listen();
      const { market } = this.market.configuration();
      await this.router.navigate([marketUrl(market, 'search/results/results')], { queryParams: { q: words } });
    }`,
    done: 'Here is what we found',
    testDone: `expect(TestBed.inject(Router).url).toContain('q=red%20lamp');`,
    when: 'this.store.isSupported()',
    providers: [
      `{ provide: VoiceSearchStore, useValue: { isSupported: () => true, listen: () => Promise.resolve('red lamp') } }`,
    ],
  }),
  'chat-search/search-chat': form({
    doc: 'People describe what they need in their own words, and get an answer.',
    title: 'Tell us what you need',
    text: 'In your own words, as you would to somebody in a shop. We come back with a few things that fit.',
    fields: [
      'text:What is it for?:long-text!',
      'budget:What may it cost?:number',
    ],
    submit: 'Ask',
    done: 'We are looking. The answer is in your messages in a moment',
    free: true,
  }),
  'guided-search/finder-teaser': finder({
    doc: 'Three questions that end in a good place to start.',
    title: 'Not sure where to start?',
    questions: [
      'Who is it for? | Just me; Somebody else; A whole household',
      'How often will it be used? | Now and then; Every week; Every day',
      'What matters most? | The price; That it lasts; That it is special',
    ],
    advice: [
      'Start with used things | They cost half, and for now and then they are more than good enough.',
      'Look at what others kept | Things with many good reviews and a seller who answers.',
      'Go for something new | With a warranty, and somebody to call if anything is wrong.',
    ],
    path: 'search/guided-search/help-me-choose',
    linkLabel: 'Answer a few more',
  }),
  'number-search/number-field': check({
    doc: 'Says what kind of number somebody has in front of them, and where to go on with it.',
    title: 'Do you have a number?',
    ask: 'Article, part or serial number',
    submit: 'Check',
    answer: `(asked) => {
  const digits = asked.replace(/[\\s-]/g, '');
  if (/^(978|979)\\d{10}$/.test(digits)) return { isGood: true, note: 'It belongs to a book. The same edition has the same number everywhere.' };
  if (/^\\d{13}$|^\\d{8}$/.test(digits)) return { isGood: true, note: 'It is on every package of the same article.' };
  if (/^(?=.*\\d)[A-Z0-9]{5,20}$/i.test(digits)) return { isGood: true, note: 'It looks like a part or serial number. Sellers often write them into the description.' };
  return undefined;
}`,
    examples: ['4006381333931', '978 3 16 148410 0', 'HS-040917'],
    bad: '12',
    fits: '{answer} is a number we can look for.',
    fails: '{answer} is too short to be one. Look at the label or the bill.',
  }),

  'saved-searches/save-this-search': action({
    doc: 'Keeps what somebody is looking for, filters included.',
    icon: 'bookmark',
    label: 'Save this search',
    text: 'We tell you when something new comes in that fits.',
    about: null,
    injects: '  private readonly router = inject(Router);',
    run: `this.store.keep('searches', { last: this.router.url })`,
    done: 'Saved. We tell you about new ones',
  }),
  'saved-searches/new-matches': collection({
    entity: 'listing',
    doc: 'The newest things that fit what somebody saved.',
    title: 'New since your last visit',
    empty: 'Nothing new has come in',
    sort: '-publishedAt',
    filters: "status: 'live'",
    with: "status: 'live'",
    all: {
      path: 'search/saved-searches',
      label: 'All saved searches',
    },
  }),

  'wanted/wanted-card': form({
    doc: 'Says what somebody is looking for, so sellers can come to them.',
    title: 'Can’t find it? Let it find you',
    text: 'Write what you are after. Sellers who have it get in touch, and you decide.',
    fields: [
      'title:What are you looking for?:text!',
      'budget:What would you pay?:number',
      'text:What matters about it?:long-text',
    ],
    submit: 'Post it',
    done: 'It is up. Sellers can answer from now on',
    free: true,
  }),
};
