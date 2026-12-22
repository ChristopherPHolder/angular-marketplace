import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { DashboardGridSettings } from './dashboard-grid-settings/dashboard-grid-settings';
import { DashboardGridSkeleton } from './dashboard-grid-skeleton/dashboard-grid-skeleton';
import { DashboardGrid } from './dashboard-grid/dashboard-grid';

describe(DashboardGrid, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('toolbar navigation main detail');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('puts the details above the figures on phones', async () => {
    mountPage({ detailFirst: true });

    const host = (
      await screen.findByRole('complementary', { name: 'Details' })
    ).closest('layout-workspace-dashboard-grid');

    await expect.poll(() => host?.className).toBe('detail-first');
  });
});

describe(DashboardGridSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(DashboardGridSettings, {
      bindings: [
        inputBinding('options', () => ({
          detail: 'nonsense',
          detailFirst: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Put the details above the figures on phones',
      }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      detail: 'beside',
      detailFirst: true,
    });
  });
});

describe(DashboardGridSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(DashboardGridSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [DashboardGrid],
  template: `
    <ng-template #toolbar><p>the toolbar</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #detail><p>the detail</p></ng-template>
    <layout-workspace-dashboard-grid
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
