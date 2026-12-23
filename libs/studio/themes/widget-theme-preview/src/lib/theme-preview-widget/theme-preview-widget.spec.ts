import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideWidget } from '@marketplace/core/widgets/util';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import { ThemesStore } from '@marketplace/studio/themes/data-access';
import { provideThemesFakes } from '@marketplace/studio/themes/testing';
import { ThemePreviewWidget } from './theme-preview-widget';

describe(ThemePreviewWidget, () => {
  it('shows the real market with the theme being edited', async () => {
    const { sent, store, draft } = await placeWidget({});

    store.set('radius', '20px');
    draft.edit({ name: 'Another name' });

    await expect
      .poll(sent)
      .toEqual({ theme: expect.objectContaining({ radius: '20px' }) });
  });

  it('can show everything else that is new as well', async () => {
    const { sent, draft } = await placeWidget({
      options: { changes: 'the whole draft' },
    });

    draft.edit({ name: 'Another name' });

    await expect.poll(sent).toEqual({ name: 'Another name' });
  });

  it('shows the time of day somebody works on, whatever the device wants', async () => {
    const { sent, store } = await placeWidget({});

    store.addNight();
    const night = store.theme()['night-color-background'];

    await expect
      .poll(sent)
      .toEqual({
        theme: expect.objectContaining({ 'color-background': night }),
      });
    store.time.set('day');
    await expect.poll(sent).toEqual({
      theme: expect.not.objectContaining({ 'night-color-background': night }),
    });
  });

  async function placeWidget(placed: object) {
    TestBed.configureTestingModule({
      providers: [provideThemesFakes(), provideWidget(placed)],
    });
    TestBed.createComponent(ThemePreviewWidget);
    const draft = TestBed.inject(StudioDraft);
    await expect.poll(() => draft.configuration()).toBeDefined();
    const frame = screen.queryByTitle<HTMLIFrameElement>(
      'Preview of the market',
    );
    const post =
      frame?.contentWindow &&
      vi.spyOn(frame.contentWindow, 'postMessage').mockReturnValue();
    const sent = () =>
      (post?.mock.calls.at(-1)?.[0] as { changes: object } | undefined)
        ?.changes;
    return { sent, draft, store: TestBed.inject(ThemesStore) };
  }
});
