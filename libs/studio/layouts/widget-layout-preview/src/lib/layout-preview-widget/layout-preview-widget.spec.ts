import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { LayoutsStore } from '@marketplace/studio/layouts/data-access';
import { provideLayoutsFakes } from '@marketplace/studio/layouts/testing';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import { LayoutPreviewWidget } from './layout-preview-widget';

describe(LayoutPreviewWidget, () => {
  it('follows the page somebody opens', async () => {
    const { store } = await placeWidget({});
    await expect.poll(address).toBe('/sneakers?preview');

    store.open('listing-details');

    await expect.poll(address).toBe('/sneakers/listing/details/L-1?preview');
  });

  it('leaves out other changes when it should', async () => {
    const { store } = await placeWidget({
      options: { changes: 'only layouts' },
    });
    const frame = await screen.findByTitle<HTMLIFrameElement>(PREVIEW);
    const post = vi.spyOn(frame.contentWindow as Window, 'postMessage');

    TestBed.inject(StudioDraft).edit({ name: 'Another name' });
    store.chooseFrame('bottom-tabs');

    await expect
      .poll(() => post.mock.calls.at(-1)?.[0])
      .toMatchObject({
        changes: { frame: 'bottom-tabs' },
      });
    expect(post.mock.calls.at(-1)?.[0]).not.toHaveProperty('changes.name');
  });

  it('says what stands where as long as there is nothing to show', async () => {
    const { store } = await placeWidget({}, []);

    store.open('listing-details');

    await screen.findByText('Buy box');
    expect(screen.queryByTitle(PREVIEW)).toBeNull();
  });

  const address = () =>
    screen.queryByTitle<HTMLIFrameElement>(PREVIEW)?.getAttribute('src');

  async function placeWidget(
    placed: object,
    listings: readonly object[] = [{ id: 'L-1' }],
  ) {
    TestBed.configureTestingModule({
      providers: [provideLayoutsFakes(), provideWidget(placed)],
    });
    TestBed.inject(ApiClientFake).onGet('markets/sneakers/listings', {
      items: listings,
      total: listings.length,
    });
    TestBed.createComponent(LayoutPreviewWidget);
    const store = TestBed.inject(LayoutsStore);
    await expect.poll(() => store.isLoaded()).toBe(true);
    return { store };
  }
});

const PREVIEW = 'Preview of the market';
