import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { DevicePreview } from './device-preview';

describe(DevicePreview, () => {
  it('starts with a phone, and gets as wide as a computer', async () => {
    TestBed.configureTestingModule({ providers: [provideMarket()] });
    TestBed.createComponent(Page);
    const card = await screen.findByText('A card');
    await expect.poll(() => card.parentElement?.style.width).toBe('390px');

    await userEvent.click(screen.getByRole('radio', { name: 'Computer' }));

    await expect.poll(() => card.parentElement?.style.width).toBe('1200px');
  });

  @Component({
    imports: [DevicePreview],
    template: `<selling-device-preview label="Preview">
      <p>A card</p>
    </selling-device-preview>`,
  })
  class Page {}
});
