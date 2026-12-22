import { TestBed } from '@angular/core/testing';
import { BoatCard } from './boat-card';

describe('BoatCard', () => {
  it('shows the listing and emits when bought', async () => {
    const fixture = TestBed.createComponent(BoatCard);
    fixture.componentRef.setInput('name', 'Blue Heron');
    fixture.componentRef.setInput('lengthFt', 22);
    fixture.componentRef.setInput('price', 18000);
    await fixture.whenStable();
    const buy = vi.fn();
    fixture.componentInstance.buy.subscribe(buy);

    const element: HTMLElement = fixture.nativeElement;
    element.querySelector('button')?.click();
    expect(element.querySelector('p')?.textContent).toBe('22 ft · €18,000');
    expect(buy).toHaveBeenCalledOnce();
  });
});
