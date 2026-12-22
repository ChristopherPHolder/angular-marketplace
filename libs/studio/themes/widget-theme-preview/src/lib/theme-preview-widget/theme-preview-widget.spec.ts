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

  it('can be as small as a few colors', async () => {
    await placeWidget({ design: 'palette' });

    await screen.findByText('A listing');
    expect(screen.queryByTitle('Preview of the market')).toBeNull();
  });

  async function placeWidget(placed: { design?: string; options?: object }) {
    TestBed.configureTestingModule({
      providers: [provideThemesFakes(), provideWidget(placed as object)],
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
