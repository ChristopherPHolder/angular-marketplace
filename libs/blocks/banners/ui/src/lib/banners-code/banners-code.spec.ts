import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { BannersCode } from '../banners-code/banners-code';

describe(BannersCode, () => {
  it('copies the code and says so', async () => {
    const user = userEvent.setup();
    TestBed.createComponent(BannersCode, {
      bindings: [inputBinding('code', () => 'SPRING')],
    });

    await user.click(
      await screen.findByRole('button', { name: 'Copy the code SPRING' }),
    );

    expect(await screen.findByText('Copied')).toBeInstanceOf(HTMLElement);
    await expect(navigator.clipboard.readText()).resolves.toBe('SPRING');
  });
});
