import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { FormWithPreviewSettings } from './form-with-preview-settings/form-with-preview-settings';
import { FormWithPreviewSkeleton } from './form-with-preview-skeleton/form-with-preview-skeleton';
import { FormWithPreview } from './form-with-preview/form-with-preview';

describe(FormWithPreview, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('navigation toolbar main detail');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('shows the preview as wide as a desktop', async () => {
    mountPage({ previewAs: 'desktop' });

    const desktop = await screen.findByRole('button', { name: 'Desktop' });

    await expect.poll(() => desktop.getAttribute('aria-pressed')).toBe('true');
    expect(
      screen
        .getByRole('button', { name: 'Phone' })
        .getAttribute('aria-pressed'),
    ).toBe('false');
  });

  it('keeps the form while looking at the preview', async () => {
    mountPage();
    const form = await screen.findByText('the main');

    await userEvent.click(screen.getByRole('button', { name: 'Preview' }));

    await expect
      .poll(() =>
        screen
          .getByRole('button', { name: 'Edit' })
          .getAttribute('aria-pressed'),
      )
      .toBe('false');
    expect(screen.getByText('the main')).toBe(form);
  });
});

describe(FormWithPreviewSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(FormWithPreviewSettings, {
      bindings: [
        inputBinding('options', () => ({
          previewAs: 'nonsense',
          previewSide: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('Show the preview as'),
      'desktop',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      previewAs: 'desktop',
      previewSide: 'end',
    });
  });
});

describe(FormWithPreviewSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(FormWithPreviewSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [FormWithPreview],
  template: `
    <ng-template #toolbar><p>the toolbar</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #detail><p>the detail</p></ng-template>
    <layout-workspace-form-with-preview
      [options]="options()"
      [slots]="
        full()
          ? {
              toolbar: { content: toolbar },
              navigation: { content: navigation },
              main: { content: main },
              detail: { content: detail },
            }
          : { main: { content: main } }
      "
    />
  `,
})
class Page {
  readonly options = input.required<Options>();
  readonly full = input.required<boolean>();
}

function mountPage(options: Options = {}, { full = true } = {}) {
  TestBed.createComponent(Page, {
    bindings: [
      inputBinding('options', () => options),
      inputBinding('full', () => full),
    ],
  });

  return {
    /** In the order of the page, which screen readers follow too. */
    readSlots: () =>
      screen
        .queryAllByText(/^the /)
        .map((slot) => slot.textContent?.slice(4))
        .join(' '),
  };
}
