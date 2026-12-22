import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ToolbarButton } from '../toolbar-button/toolbar-button';
import { ToolbarItem } from '../toolbar-item/toolbar-item';
import { Toolbar } from './toolbar';

describe(Toolbar, () => {
  it('is one stop for the tab key', async () => {
    mountToolbar();
    await screen.findByRole('toolbar', { name: 'Text' });

    await userEvent.tab();
    expect(getFocused()).toBe('Bold');

    await userEvent.tab();
    expect(getFocused()).toBe('Save');
  });

  it('moves with the arrow keys, past what is disabled and around the end', async () => {
    mountToolbar();
    (await screen.findByRole('button', { name: 'Bold' })).focus();

    await userEvent.keyboard('{ArrowRight}');
    expect(getFocused()).toBe('Help');

    await userEvent.keyboard('{ArrowRight}');
    expect(getFocused()).toBe('Bold');

    await userEvent.keyboard('{End}');
    expect(getFocused()).toBe('Help');
  });

  it('comes back to the control that was used last', async () => {
    mountToolbar();
    (await screen.findByRole('button', { name: 'Bold' })).focus();
    await userEvent.keyboard('{ArrowRight}');
    await userEvent.tab();

    await userEvent.tab({ shift: true });

    expect(getFocused()).toBe('Help');
  });

  it('says whether something is on', async () => {
    const { bold } = mountToolbar();

    await userEvent.click(await screen.findByRole('button', { name: 'Bold' }));

    expect(bold()).toBe(true);
    await screen.findByRole('button', { name: 'Bold', pressed: true });
  });
});

@Component({
  imports: [Toolbar, ToolbarButton, ToolbarItem],
  template: `
    <ds-toolbar label="Text">
      <button dsToolbarButton [pressed]="bold()" (click)="bold.set(!bold())">
        Bold
      </button>
      <button dsToolbarButton disabled>Italic</button>
      <hr />
      <a dsToolbarItem href="#help">Help</a>
    </ds-toolbar>
    <button>Save</button>
  `,
})
class ToolbarHost {
  readonly bold = signal(false);
}

function mountToolbar() {
  return TestBed.createComponent(ToolbarHost).componentInstance;
}

function getFocused() {
  return document.activeElement?.textContent?.trim();
}
