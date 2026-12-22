import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { LoadFailure } from './load-failure';

describe(LoadFailure, () => {
  it('says when something is gone, where trying again makes no sense', async () => {
    mountLoadFailure({ status: 404 });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('offers another try for everything else', async () => {
    const retry = mountLoadFailure({ status: 503 });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Try again' }),
    );

    expect(retry).toHaveBeenCalledOnce();
    expect(screen.getByRole('alert').textContent).toBe(
      'We couldn’t load this page',
    );
  });

  function mountLoadFailure(error: unknown) {
    const retry = vi.fn<() => void>();
    TestBed.createComponent(LoadFailure, {
      bindings: [
        inputBinding('error', () => error),
        outputBinding('retry', retry),
      ],
    });
    return retry;
  }
});
