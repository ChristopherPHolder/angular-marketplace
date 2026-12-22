import { TestBed } from '@angular/core/testing';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { PageStarts } from './page-starts';

const START = {
  template: 'magazine',
  slots: { main: [{ arrange: 'stack', widgets: [{ widget: 'a/b/history' }] }] },
};

describe(PageStarts, () => {
  it('arranges a page the way it starts', () => {
    const starts = createPageStarts();

    expect(starts.arrangementOf('about')).toEqual(START);
    expect(starts.arrangementOf('press')).toBeUndefined();
  });

  it('keeps nothing of it once a market arranged the page', () => {
    const starts = createPageStarts();

    TestBed.inject(MarketStore).use(
      mergeConfiguration({ pages: { about: { template: 'tabs', slots: {} } } }),
    );

    expect(starts.arrangementOf('about')).toEqual({
      template: 'tabs',
      slots: {},
    });
  });

  function createPageStarts() {
    const starts = TestBed.inject(PageStarts);
    starts.add('about', START);
    return starts;
  }
});
