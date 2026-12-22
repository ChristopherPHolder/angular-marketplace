import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { SplitMapSettings } from './split-map-settings/split-map-settings';
import { SplitMapSkeleton } from './split-map-skeleton/split-map-skeleton';
import { SplitMap } from './split-map/split-map';

describe(SplitMap, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('summary filters main footer map');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('pulls the list up over the map', async () => {
    mountPage({ sheet: 'half' });
    const up = await screen.findByRole<HTMLButtonElement>('button', {
      name: 'More of the list',
    });
    await expect.poll(() => up.disabled).toBe(false);

    await userEvent.click(up);

    await expect.poll(() => up.disabled).toBe(true);
  });
});

describe(SplitMapSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(SplitMapSettings, {
      bindings: [
        inputBinding('options', () => ({
          mapSide: 'nonsense',
          mapShare: 7000,
          sheet: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('Side of the map on large screens'),
      'start',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      mapSide: 'start',
      mapShare: 50,
      sheet: 'half',
    });
  });
});

describe(SplitMapSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(SplitMapSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [SplitMap],
  template: `
    <ng-template #summary><p>the summary</p></ng-template>
    <ng-template #filters><p>the filters</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #map><p>the map</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <layout-results-split-map
      [options]="options()"
      [slots]="
        full()
          ? {
              summary: { content: summary },
              filters: { content: filters },
              main: { content: main },
              map: { content: map },
              footer: { content: footer },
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
