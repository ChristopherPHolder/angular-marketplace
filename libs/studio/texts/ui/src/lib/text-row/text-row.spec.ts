import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { TextRow } from './text-row';

describe(TextRow, () => {
  it('hands over what somebody wrote once they are done', async () => {
    TestBed.configureTestingModule({ providers: [provideMarket()] });
    const written = vi.fn<(text: string) => void>();
    TestBed.createComponent(TextRow, {
      bindings: [
        inputBinding('original', () => 'Bag'),
        inputBinding('now', () => 'Warenkorb'),
        outputBinding('written', written),
      ],
    });

    await userEvent.type(
      await screen.findByRole('textbox', { name: /^Bag/ }),
      'Korb{Tab}',
    );

    expect(written).toHaveBeenCalledExactlyOnceWith('Korb');
  });
});
