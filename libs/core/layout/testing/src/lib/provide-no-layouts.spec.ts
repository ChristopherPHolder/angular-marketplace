import { TestBed } from '@angular/core/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideNoLayouts } from './provide-no-layouts';

describe(provideNoLayouts, () => {
  it('has a registry that knows no layout', async () => {
    TestBed.configureTestingModule({ providers: [provideNoLayouts()] });
    const registry = TestBed.inject(LayoutRegistry);

    expect(registry.find('frame', 'sidebar')).toBeUndefined();
    await expect(registry.load('frame', 'sidebar')).rejects.toThrow(
      'No layouts here',
    );
  });
});
