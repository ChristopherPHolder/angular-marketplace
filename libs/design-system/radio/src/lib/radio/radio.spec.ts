import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { RadioOption } from '../radio-option/radio-option';
import { Radio } from './radio';

describe(Radio, () => {
  it('picks one option at a time', async () => {
    const { delivery, getChecked } = mountDelivery('pickup');
    await expect.poll(getChecked).toEqual(['pickup']);

    await userEvent.click(screen.getByText('Courier'));

    await expect.poll(getChecked).toEqual(['courier']);
    expect(delivery()).toBe('courier');
  });

  it('describes an option without making its name longer', async () => {
    mountDelivery('pickup');

    const courier = await screen.findByRole('radio', { name: /Courier/ });

    await expect
      .poll(() => getDescription(courier))
      .toBe('Tomorrow before noon');
  });

  it('is touched when the focus leaves the group, not when it moves inside', async () => {
    const { delivery, touchSpy } = mountDelivery('pickup');
    await screen.findByRole('radiogroup', { name: 'Delivery' });

    await userEvent.tab();
    await userEvent.keyboard('{ArrowDown}');
    expect(delivery()).toBe('courier');
    expect(touchSpy).not.toHaveBeenCalled();
    await userEvent.tab();

    expect(touchSpy).toHaveBeenCalledOnce();
  });

  it('disables every option at once', async () => {
    const { disabled } = mountDelivery('pickup');
    const options = await screen.findAllByRole<HTMLInputElement>('radio');

    disabled.set(true);

    await expect
      .poll(() => options.map((option) => option.disabled))
      .toEqual([true, true]);
  });
});

/** The text a screen reader reads after the name. */
function getDescription(option: HTMLElement) {
  const id = option.getAttribute('aria-describedby') ?? '';
  return document.getElementById(id)?.textContent;
}

function mountDelivery(initialDelivery: string) {
  const { componentInstance } = TestBed.createComponent(DeliveryHost);
  componentInstance.delivery.set(initialDelivery);

  return {
    delivery: componentInstance.delivery,
    disabled: componentInstance.disabled,
    touchSpy: componentInstance.touchSpy,
    getChecked: () =>
      screen
        .queryAllByRole<HTMLInputElement>('radio', { checked: true })
        .map((option) => option.value),
  };
}

@Component({
  imports: [Radio, RadioOption],
  template: `
    <ds-radio
      label="Delivery"
      [disabled]="disabled()"
      [(value)]="delivery"
      (touch)="touchSpy()"
    >
      <ds-radio-option value="pickup">Pick it up</ds-radio-option>
      <ds-radio-option value="courier" description="Tomorrow before noon">
        Courier <span slot="end">€5</span>
      </ds-radio-option>
    </ds-radio>
  `,
})
class DeliveryHost {
  readonly delivery = signal('');
  readonly disabled = signal(false);
  readonly touchSpy = vi.fn();
}
