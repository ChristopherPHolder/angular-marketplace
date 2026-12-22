import { Component, input, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PhoneSheet } from './phone-sheet';

describe(PhoneSheet, () => {
  it('stays the element it is on', async () => {
    mountFilters();

    const filters = await screen.findByRole('complementary');

    expect(filters.getAttribute('popover')).toBe('');
    await expect.poll(() => filters.dataset['from']).toBe('end');
  });

  it('has an id for the button that opens it', async () => {
    mountFilters();
    const filters = await screen.findByRole('complementary');

    const button = screen.getByRole('button', { name: 'Filters' });

    await expect.poll(() => filters.id).toMatch(/^ds-phone-sheet-/);
    expect(button.getAttribute('popovertarget')).toBe(filters.id);
  });

  it('closes with its button', async () => {
    const { togglePopover } = mountFilters();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show results' }),
    );

    expect(togglePopover).toHaveBeenCalledExactlyOnceWith(false);
  });

  it('closes after following a link, but not after using a field', async () => {
    const { togglePopover } = mountFilters();

    await userEvent.type(await screen.findByLabelText('Color'), 'red');
    expect(togglePopover).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole('link', { name: 'All chairs' }));

    expect(togglePopover).toHaveBeenCalledExactlyOnceWith(false);
  });

  it('joins the page when the window gets large, with what was typed', async () => {
    const large = Object.assign(new EventTarget(), { matches: false });
    vi.stubGlobal('matchMedia', () => large);
    onTestFinished(() => void vi.unstubAllGlobals());
    const { togglePopover } = mountFilters();
    const color = await screen.findByLabelText<HTMLInputElement>('Color');
    await userEvent.type(color, 'red');

    large.dispatchEvent(new Event('change'));

    expect(togglePopover).toHaveBeenCalledExactlyOnceWith(false);
    expect(color.value).toBe('red');
    expect(document.activeElement).toBe(color);
  });

  it('stays open when the window gets large, where it is a sheet as well', async () => {
    const large = Object.assign(new EventTarget(), { matches: false });
    vi.stubGlobal('matchMedia', () => large);
    onTestFinished(() => void vi.unstubAllGlobals());
    const { togglePopover } = mountFilters({ everywhere: true });
    const filters = await screen.findByRole('complementary');
    await expect.poll(() => filters.dataset).toHaveProperty('everywhere');

    large.dispatchEvent(new Event('change'));

    expect(togglePopover).not.toHaveBeenCalled();
  });
});

/** jsdom has no popovers, so tests watch what is asked of the browser. */
function mountFilters({ everywhere = false } = {}) {
  const togglePopover = vi.fn<(force?: boolean) => boolean>();
  HTMLElement.prototype.togglePopover = togglePopover as never;
  onTestFinished(() => {
    Reflect.deleteProperty(HTMLElement.prototype, 'togglePopover');
  });
  TestBed.createComponent(Filters, {
    bindings: [inputBinding('everywhere', () => everywhere)],
  });

  return { togglePopover };
}

@Component({
  imports: [PhoneSheet],
  template: `
    <button type="button" [attr.popovertarget]="filters.id()">Filters</button>
    <aside
      #filters="dsPhoneSheet"
      dsPhoneSheet="end"
      closeLabel="Show results"
      [everywhere]="everywhere()"
    >
      <input aria-label="Color" />
      <a href="#all">All chairs</a>
    </aside>
  `,
})
class Filters {
  readonly everywhere = input.required<boolean>();
}
