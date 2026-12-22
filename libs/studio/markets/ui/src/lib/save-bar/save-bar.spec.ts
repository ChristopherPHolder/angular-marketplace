import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SaveBar } from './save-bar';

describe(SaveBar, () => {
  it('has nothing to do while nothing changed', async () => {
    mountBar({ unsaved: false });

    const save = await screen.findByRole('button', { name: 'Save the draft' });
    expect(save).toHaveProperty('disabled', true);
    expect(screen.getByRole('status').textContent).toContain('everybody sees');
  });

  it('saves or takes back what changed', async () => {
    const { saved, steppedBack, discarded } = mountBar({
      unsaved: true,
      canStepBack: true,
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the draft' }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'Undo' }));
    await userEvent.click(screen.getByRole('button', { name: 'Discard' }));

    expect(saved).toHaveBeenCalledOnce();
    expect(steppedBack).toHaveBeenCalledOnce();
    expect(discarded).toHaveBeenCalledOnce();
    expect(screen.getByRole('button', { name: 'Redo' })).toHaveProperty(
      'disabled',
      true,
    );
  });

  it('leads to publishing once it is saved', async () => {
    mountBar({ unsaved: false, waiting: true });

    const link = await screen.findByRole('link');
    expect(link.getAttribute('href')).toContain('studio/publishing');
  });

  it('says why saving failed', async () => {
    mountBar({ unsaved: true, problem: 'Somebody was faster' });

    expect(await screen.findByText('Somebody was faster')).toBeInstanceOf(
      HTMLElement,
    );
  });

  function mountBar(inputs: {
    unsaved: boolean;
    waiting?: boolean;
    canStepBack?: boolean;
    problem?: string;
  }) {
    const [saved, steppedBack, discarded] = [vi.fn(), vi.fn(), vi.fn()];
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    TestBed.createComponent(SaveBar, {
      bindings: [
        ...Object.entries(inputs).map(([name, value]) =>
          inputBinding(name, () => value),
        ),
        outputBinding('saved', saved),
        outputBinding('steppedBack', steppedBack),
        outputBinding('discarded', discarded),
      ],
    });
    return { saved, steppedBack, discarded };
  }
});
