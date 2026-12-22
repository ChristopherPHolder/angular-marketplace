import { TestBed } from '@angular/core/testing';
import { injectWidget, provideWidget } from './inject-widget';

describe(injectWidget, () => {
  it('gives the widget what it was placed with', () => {
    const widget = placeWidget({
      design: 'grid',
      context: { listingId: 'demo:12' },
    });

    expect(widget).toEqual({
      design: 'grid',
      options: {},
      context: { listingId: 'demo:12' },
    });
  });

  function placeWidget(placed: Parameters<typeof provideWidget>[0]) {
    TestBed.configureTestingModule({ providers: [provideWidget(placed)] });
    return TestBed.runInInjectionContext(() => injectWidget());
  }
});
