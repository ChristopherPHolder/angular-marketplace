import { Component } from '@angular/core';
import { widgetsOf } from './widgets-of';

@Component({ template: '' })
class Gallery {}

describe(widgetsOf, () => {
  it('knows the names without downloading anything', () => {
    const loads = vi.fn();

    const widgets = widgetsOf(
      'listing',
      { details: ['gallery', 'key-facts'], reviews: ['rating'] },
      loads,
    );

    expect(widgets.map(({ name }) => name)).toEqual([
      'listing/details/gallery',
      'listing/details/key-facts',
      'listing/reviews/rating',
    ]);
    expect(loads).not.toHaveBeenCalled();
  });

  it('finds a widget in the list of its area', async () => {
    const [gallery] = widgetsOf(
      'listing',
      { details: ['gallery'] },
      async () => ({ 'details/gallery': async () => Gallery }),
    );

    expect(await gallery.load()).toBe(Gallery);
  });
});
