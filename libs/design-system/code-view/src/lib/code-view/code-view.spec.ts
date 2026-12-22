import { inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { CodeView } from './code-view';

const ANSWER =
  '{\n  "order": {\n    "id": 4,\n    "paid": true\n  },\n  "ok": 1\n}';

describe(CodeView, () => {
  it('shows the code exactly as it is, with numbers beside it', async () => {
    mountCodeView();

    const region = await screen.findByRole('region', { name: 'Answer' });

    expect(getCode(region)).toBe(ANSWER);
    expect(getNumbers()).toEqual(['1', '2', '3', '4', '5', '6', '7']);
  });

  it('folds what belongs together and shows it again', async () => {
    mountCodeView();
    const fold = await screen.findByRole('button', {
      name: 'Show or hide lines 2',
    });

    await userEvent.click(fold);

    await expect.poll(getNumbers).toEqual(['1', '2', '5', '6', '7']);
    expect(fold.getAttribute('aria-expanded')).toBe('false');
    await userEvent.click(fold);
    await expect.poll(getNumbers).toHaveLength(7);
  });

  it('copies all of it, also what is folded', async () => {
    const user = userEvent.setup();
    mountCodeView();
    await user.click(
      await screen.findByRole('button', { name: 'Show or hide lines 2' }),
    );

    await user.click(screen.getByRole('button', { name: 'Copy' }));

    await screen.findByRole('button', { name: 'Copied' });
    expect(await navigator.clipboard.readText()).toBe(ANSWER);
  });

  it('shows new code completely', async () => {
    const { code } = mountCodeView();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Show or hide lines 1' }),
    );
    await expect.poll(getNumbers).toEqual(['1', '7']);

    code.set('{\n  "a": 1,\n  "b": 2\n}');

    await expect.poll(getNumbers).toEqual(['1', '2', '3', '4']);
  });
});

function mountCodeView() {
  const code = signal(ANSWER);
  TestBed.createComponent(CodeView, {
    bindings: [
      inputBinding('code', code),
      inputBinding('language', () => 'json'),
      inputBinding('label', () => 'Answer'),
      inputBinding('texts', () => ({
        copy: 'Copy',
        copied: 'Copied',
        fold: 'Show or hide lines',
      })),
    ],
  });
  return { code };
}

function getCode(region: HTMLElement) {
  return region.querySelector('code')?.textContent?.trimEnd();
}

function getNumbers() {
  return [...document.querySelectorAll('[data-number]')].map((line) =>
    line.getAttribute('data-number'),
  );
}
