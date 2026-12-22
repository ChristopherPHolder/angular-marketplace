import { TestBed } from '@angular/core/testing';
import { HorseCard } from './horse-card';

describe('HorseCard', () => {
  it('shows the listing and emits when bought', async () => {
    const fixture = TestBed.createComponent(HorseCard);
    fixture.componentRef.setInput('name', 'Comet');
    fixture.componentRef.setInput('heightCm', 168);
    fixture.componentRef.setInput('price', 18000);
    await fixture.whenStable();
    const buy = vi.fn();
    fixture.componentInstance.buy.subscribe(buy);

    const element: HTMLElement = fixture.nativeElement;
    element.querySelector('button')?.click();
    expect(element.querySelector('p')?.textContent).toBe('168 cm · €18,000');
    expect(buy).toHaveBeenCalledOnce();
  });
});
