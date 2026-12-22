import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { ErrorMessage } from './error-message';

describe(ErrorMessage, () => {
  it('announces what went wrong', async () => {
    mountErrorMessage();

    await expect.poll(readAlert).toBe('Something went wrong');
  });

  it("says it in the market's own words", async () => {
    TestBed.inject(MarketStore).use(
      mergeConfiguration({
        texts: { 'Something went wrong': 'Oh no, a pothole' },
      }),
    );
    mountErrorMessage();

    await expect.poll(readAlert).toBe('Oh no, a pothole');
  });

  it('asks to try again', async () => {
    const { retry } = mountErrorMessage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Try again' }),
    );

    expect(retry).toHaveBeenCalledOnce();
  });

  it('offers no way to try again when that is pointless', async () => {
    TestBed.createComponent(ErrorMessage, {
      bindings: [inputBinding('canRetry', () => false)],
    });
    await expect.poll(readAlert).toBe('Something went wrong');

    expect(screen.queryByRole('button')).toBeNull();
  });

  function readAlert() {
    return screen.getByRole('alert').textContent;
  }

  function mountErrorMessage() {
    const retry = vi.fn<() => void>();
    TestBed.createComponent(ErrorMessage, {
      bindings: [outputBinding('retry', retry)],
    });
    return { retry };
  }
});
