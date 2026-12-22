import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { TwoColumnsSettings } from './two-columns-settings/two-columns-settings';
import { TwoColumnsSkeleton } from './two-columns-skeleton/two-columns-skeleton';
import { TwoColumns } from './two-columns/two-columns';

describe(TwoColumns, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect
      .poll(readSlots)
      .toBe('media summary actions main side related');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('puts the buttons under the summary instead of into a bar', async () => {
    mountPage({ actions: 'inline' });

    const host = (
      await screen.findByRole('group', { name: 'Actions' })
    ).closest<HTMLElement>('layout-details-two-columns');

    await expect.poll(() => host?.dataset['actions']).toBe('inline');
  });
});

describe(TwoColumnsSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(TwoColumnsSettings, {
      bindings: [
        inputBinding('options', () => ({
          media: 'nonsense',
          actions: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('Width of the pictures on large screens'),
      'wide',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      media: 'wide',
      actions: 'bar',
    });
  });
});

describe(TwoColumnsSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(TwoColumnsSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [TwoColumns],
  template: `
    <ng-template #media><p>the media</p></ng-template>
    <ng-template #summary><p>the summary</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #side><p>the side</p></ng-template>
    <ng-template #related><p>the related</p></ng-template>
    <ng-template #actions><p>the actions</p></ng-template>
    <layout-details-two-columns
      [options]="options()"
      [slots]="
        full()
          ? {
              media: { content: media },
              summary: { content: summary },
              main: { content: main },
              side: { content: side },
              related: { content: related },
              actions: { content: actions },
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
