import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { StickySummarySettings } from './sticky-summary-settings/sticky-summary-settings';
import { StickySummarySkeleton } from './sticky-summary-skeleton/sticky-summary-skeleton';
import { StickySummary } from './sticky-summary/sticky-summary';

describe(StickySummary, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect
      .poll(readSlots)
      .toBe('summary actions side media main related');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('has the summary and what to do before the long read', async () => {
    mountPage();

    const actions = await screen.findByRole('group', { name: 'Actions' });

    expect(actions.textContent).toBe('the actions');
    expect(actions.compareDocumentPosition(screen.getByText('the main'))).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });
});

describe(StickySummarySettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(StickySummarySettings, {
      bindings: [
        inputBinding('options', () => ({ side: 'nonsense', card: 'nonsense' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('Side of the summary on large screens'),
      'start',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      side: 'start',
      card: 'raised',
    });
  });
});

describe(StickySummarySkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(StickySummarySkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [StickySummary],
  template: `
    <ng-template #media><p>the media</p></ng-template>
    <ng-template #summary><p>the summary</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #side><p>the side</p></ng-template>
    <ng-template #related><p>the related</p></ng-template>
    <ng-template #actions><p>the actions</p></ng-template>
    <layout-details-sticky-summary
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
