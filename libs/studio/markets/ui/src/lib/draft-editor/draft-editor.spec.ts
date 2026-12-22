import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { DraftEditor, Editing } from './draft-editor';

describe(DraftEditor, () => {
  it('draws the fields once there is something to change', async () => {
    const page = openPage();
    page.isLoaded.set(false);
    await expect.poll(() => screen.queryByRole('textbox')).toBeNull();

    page.isLoaded.set(true);

    await screen.findByRole('textbox', { name: 'Name' });
  });

  it('goes a step back with the keyboard, but not while somebody writes', async () => {
    const page = openPage();
    const name = await screen.findByRole('textbox', { name: 'Name' });

    await userEvent.click(name);
    await userEvent.keyboard('{Control>}z{/Control}');
    expect(page.stepBack).not.toHaveBeenCalled();

    name.blur();
    await userEvent.keyboard('{Control>}z{Shift>}z{/Shift}{/Control}');
    expect(page.stepBack).toHaveBeenCalledOnce();
    expect(page.stepForward).toHaveBeenCalledOnce();
  });

  it('saves when somebody asks for it', async () => {
    const { save } = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the draft' }),
    );

    expect(save).toHaveBeenCalledOnce();
  });

  it('locks everything for people who may only look', async () => {
    const page = openPage();
    page.canManage.set(false);

    await screen.findByText('You can look around here', { exact: false });
    expect(screen.getByRole('group')).toHaveProperty('disabled', true);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('can be tried again', async () => {
    const page = openPage();
    page.isLoaded.set(false);
    page.error.set(new Error('Offline'));

    await userEvent.click(
      await screen.findByRole('button', { name: /again/i }),
    );

    expect(page.reload).toHaveBeenCalledOnce();
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket()],
    });
    return TestBed.createComponent(Page).componentInstance;
  }
});

@Component({
  imports: [DraftEditor],
  template: `<studio-draft-editor [editing]="this">
    <ng-template><input aria-label="Name" /></ng-template>
  </studio-draft-editor>`,
})
class Page implements Editing {
  readonly isLoaded = signal(true);
  readonly error = signal<Error | undefined>(undefined);
  readonly canManage = signal(true);
  readonly isUnsaved = signal(true);
  readonly isWaiting = signal(false);
  readonly isBusy = signal(false);
  readonly problem = signal(undefined);
  readonly save = vi.fn();
  readonly canStepBack = signal(true);
  readonly canStepForward = signal(true);
  readonly stepBack = vi.fn();
  readonly stepForward = vi.fn();
  readonly discard = vi.fn();
  readonly reload = vi.fn();
}
