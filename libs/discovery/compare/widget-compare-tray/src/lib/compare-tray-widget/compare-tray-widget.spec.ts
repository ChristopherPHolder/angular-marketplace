import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { CompareStore } from '@marketplace/discovery/compare/data-access';
import {
  CompareSeed,
  provideCompareFakes,
} from '@marketplace/discovery/compare/testing';
import { CompareTrayWidget } from '../compare-tray-widget/compare-tray-widget';

describe(CompareTrayWidget, () => {
  it('counts what there is', async () => {
    mountCompareTray();
    const first = await screen.findByRole('link', { name: /To compare/ });

    await expect.poll(() => first.textContent).toContain('2');
    await expect
      .poll(() => first.getAttribute('href'))
      .toBe('/wheels/discovery/compare/compare');
  });

  it('says how many wait to who can’t see the dot', async () => {
    mountCompareTray();

    expect(
      await screen.findByRole('link', { name: /2 waiting/ }),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountCompareTray({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: CompareSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCompareFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
      ],
    });
    const kept = TestBed.inject(CompareStore);
    ['demo:1', 'demo:2'].forEach((id) => kept.add(id));
    TestBed.createComponent(CompareTrayWidget);
  }
});
