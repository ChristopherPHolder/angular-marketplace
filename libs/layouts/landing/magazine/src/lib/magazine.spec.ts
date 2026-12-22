import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { MagazineSettings } from './magazine-settings/magazine-settings';
import { MagazineSkeleton } from './magazine-skeleton/magazine-skeleton';
import { Magazine } from './magazine/magazine';

describe(Magazine, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('hero extra main footer');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('calls the smaller stories what the market calls them', async () => {
    mountPage({ extraTitle: 'Fresh from the studio' });

    expect(
      await screen.findByRole('heading', { name: 'Fresh from the studio' }),
    ).toBeTruthy();
  });
});

describe(MagazineSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(MagazineSettings, {
      bindings: [
        inputBinding('options', () => ({ extraTitle: 7, lead: 'nonsense' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('Side of the cover story'),
      'end',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      extraTitle: 'More stories',
      lead: 'end',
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
    <ng-template #hero><p>the hero</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #extra><p>the extra</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <layout-landing-magazine
      [options]="options()"
      [slots]="
        full()
          ? {
              hero: { content: hero },
              main: { content: main },
              extra: { content: extra },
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
