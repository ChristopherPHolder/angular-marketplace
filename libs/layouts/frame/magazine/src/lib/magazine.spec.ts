import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { MagazineSettings } from './magazine-settings/magazine-settings';
import { MagazineSkeleton } from './magazine-skeleton/magazine-skeleton';
import { Magazine } from './magazine/magazine';

describe(Magazine, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('header navigation main aside footer');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('names the side column after what the market calls it', async () => {
    mountPage({ asideTitle: 'Spring edition' });

    const aside = await screen.findByRole('complementary');
    await expect
      .poll(() => within(aside).getByRole('heading').textContent)
      .toBe('Spring edition');
  });
});

describe(MagazineSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(MagazineSettings, {
      bindings: [
        inputBinding('options', () => ({
          masthead: 'nonsense',
          rules: 'nonsense',
          asideTitle: 7,
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('Name of the magazine'),
      'start',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      masthead: 'start',
      rules: 'thick',
      asideTitle: 'In this issue',
    });
  });
});

describe(MagazineSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(MagazineSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [Magazine],
  template: `
    <ng-template #header><p>the header</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #aside><p>the aside</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <layout-frame-magazine
      [options]="options()"
      [slots]="
        full()
          ? {
              header: { content: header },
              navigation: { content: navigation },
              main: { content: main },
              aside: { content: aside },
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
