import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { provideGuidesFakes } from '@marketplace/discovery/guides/testing';
import { guideMother } from '@marketplace/entities/guide/testing';
import { GuideTagsWidget } from './guide-tags-widget';

describe(GuideTagsWidget, () => {
  it('leads to the guides with a tag', async () => {
    mountGuideTags([['winter'], ['engine', 'winter']]);

    const link = await screen.findByRole('link', { name: 'engine' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/discovery/guides?tags=engine');
  });

  it('writes a tag larger the more guides have it', async () => {
    mountGuideTags([['winter'], ['engine', 'winter']]);

    await screen.findByRole('link', { name: 'winter' });
    expect(readSize('winter')).toBeGreaterThan(readSize('engine'));
  });

  it('takes a tag away again', async () => {
    mountGuideTags([['winter']]);
    const link = await screen.findByRole('link', { name: 'winter' });

    await userEvent.click(link);
    await expect.poll(() => link.getAttribute('aria-current')).toBe('true');
    await userEvent.click(link);

    await expect.poll(() => link.getAttribute('aria-current')).toBeNull();
  });

  it('keeps those most guides have where there are too many', async () => {
    mountGuideTags([['winter'], ['engine', 'winter']], {
      options: { count: 1 },
    });

    await screen.findByRole('link', { name: 'winter' });
    expect(screen.queryByRole('link', { name: 'engine' })).toBeNull();
  });

  it('isn’t there while no guide has a tag', async () => {
    const host = mountGuideTags([[]]);

    await expect.poll(() => host.hidden).toBe(true);
    expect(screen.queryByRole('heading')).toBeNull();
  });

  const readSize = (name: string) =>
    parseFloat(screen.getByRole('link', { name }).style.fontSize);

  function mountGuideTags(
    tagsOf: readonly (readonly string[])[],
    placed: Partial<PlacedWidget> = {},
  ): HTMLElement {
    const guides = tagsOf.map((tags, n) =>
      guideMother.build({ id: `demo:${n}`, tags, status: 'published' }),
    );
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideGuidesFakes({ guides }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    return TestBed.createComponent(GuideTagsWidget).nativeElement;
  }
});
