import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { HandoverMark } from '@marketplace/services/rentals/util';
import { HandoverCheck } from './handover-check';

describe(HandoverCheck, () => {
  it('needs a word about every mark before somebody signs', async () => {
    const signed = mountCheck();
    const inside = await screen.findByRole('radiogroup', { name: 'Inside' });

    await userEvent.click(
      within(inside).getByRole('radio', { name: 'Not quite' }),
    );
    await expect.poll(() => signButton().disabled).toBe(true);
    await userEvent.type(
      screen.getByRole('textbox', { name: 'What is wrong: Inside' }),
      'A torn seat',
    );
    await userEvent.click(signButton());

    expect(signed).toEqual([
      { marks: [{ point: 'Inside', note: 'A torn seat' }], pictures: 0 },
    ]);
  });

  it('remembers what was marked at the start', async () => {
    const signed = mountCheck([{ point: 'Outside', note: 'A scratch' }]);
    await screen.findByText('Marked at the start');

    await userEvent.click(signButton());

    expect(signed).toEqual([
      { marks: [{ point: 'Outside', note: 'A scratch' }], pictures: 0 },
    ]);
  });

  const signButton = () =>
    screen.getByRole<HTMLButtonElement>('button', { name: 'Sign it' });

  function mountCheck(before: readonly HandoverMark[] = []): unknown[] {
    const signed: unknown[] = [];
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels', language: 'en' })],
    });
    TestBed.createComponent(HandoverCheck, {
      bindings: [
        inputBinding('before', () => before),
        inputBinding('submitLabel', () => 'Sign it'),
        outputBinding('signed', (check) => signed.push(check)),
      ],
    });
    return signed;
  }
});
