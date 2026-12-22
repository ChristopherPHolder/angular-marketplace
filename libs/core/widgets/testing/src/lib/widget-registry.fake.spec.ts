import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { WidgetRegistry } from '@marketplace/core/widgets/util';
import {
  WidgetRegistryFake,
  provideWidgetRegistryFake,
} from './widget-registry.fake';

describe(WidgetRegistryFake, () => {
  it('stands in for the real registry', async () => {
    TestBed.configureTestingModule({
      providers: [provideWidgetRegistryFake()],
    });
    const fake = TestBed.inject(WidgetRegistryFake);
    const registry = TestBed.inject(WidgetRegistry);
    fake.setWidgets({ 'listing/details/gallery': Gallery });

    await registry.preload(['listing/details/gallery', 'listing/details/map']);

    expect(registry.find('listing/details/gallery')).toBe(Gallery);
    expect(registry.find('listing/details/map')).toBeUndefined();
    expect(fake.getPreloaded()).toEqual([
      'listing/details/gallery',
      'listing/details/map',
    ]);
  });
});

@Component({ selector: 'core-gallery', template: '' })
class Gallery {}
