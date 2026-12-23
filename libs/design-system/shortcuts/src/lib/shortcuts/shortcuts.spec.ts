import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fakeMediaQueries } from '@marketplace/toolkit/testing';
import { Shortcuts } from './shortcuts';

describe(Shortcuts, () => {
  it('does what the key stands for, wherever the focus is', async () => {
    const { approve } = mountDesk();

    await userEvent.keyboard('a');
    await userEvent.click(screen.getByRole('checkbox'));
    await userEvent.keyboard('A');

    expect(approve).toHaveBeenCalledTimes(2);
  });

  it('stays out of the way while somebody writes', async () => {
    const { approve } = mountDesk();

    await userEvent.type(screen.getByRole('textbox'), 'a bag');

    expect(approve).not.toHaveBeenCalled();
    expect(screen.getByRole('textbox')).toHaveProperty('value', 'a bag');
  });

  it('leaves the keys of the browser alone', async () => {
    const { approve } = mountDesk();

    await userEvent.keyboard('{Control>}a{/Control}');
    await userEvent.keyboard('{Meta>}a{/Meta}');

    expect(approve).not.toHaveBeenCalled();
  });

  it('waits until a dialog on top is closed', async () => {
    const { approve } = mountDesk();
    const dialog = document.body.appendChild(document.createElement('dialog'));
    dialog.setAttribute('open', '');

    await userEvent.keyboard('a');
    expect(approve).not.toHaveBeenCalled();

    dialog.remove();
    await userEvent.keyboard('a');
    expect(approve).toHaveBeenCalledOnce();
  });

  it('does nothing on a phone, where nobody sees which keys there are', async () => {
    onTestFinished(fakeMediaQueries('(pointer: coarse)'));
    const { approve } = mountDesk();

    await userEvent.keyboard('a');

    expect(approve).not.toHaveBeenCalled();
  });

  it('can be switched off', async () => {
    const { approve, off } = mountDesk();
    off.set(true);
    TestBed.tick();

    await userEvent.keyboard('a');

    expect(approve).not.toHaveBeenCalled();
  });

  function mountDesk() {
    const approve = vi.fn();
    const off = signal(false);
    @Component({
      imports: [Shortcuts],
      template: `<div [dsShortcuts]="shortcuts" [dsShortcutsOff]="off()">
        <input aria-label="Reason" />
        <input type="checkbox" aria-label="Seen" />
      </div>`,
    })
    class Desk {
      readonly shortcuts = [{ key: 'a', label: 'Approve', run: approve }];
      readonly off = off;
    }
    TestBed.createComponent(Desk).detectChanges();
    return { approve, off };
  }
});
