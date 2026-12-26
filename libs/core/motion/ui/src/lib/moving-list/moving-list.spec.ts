import { Component, input } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { fakeMediaQueries } from '@marketplace/toolkit/testing';
import { MovingList } from './moving-list';

describe(MovingList, () => {
  it('moves what is still there from its old place, and fades the rest in', async () => {
    const { show, played } = mountList(['Chair', 'Table', 'Lamp']);
    await screen.findByText('Lamp');
    expect(played()).toEqual([]);

    await show(['Lamp', 'Table', 'Shelf']);

    // Every line is 10 pixels high. The table stays where it is.
    expect(played()).toEqual([
      ['Lamp', { translate: '0px 20px' }],
      ['Shelf', { opacity: 0, scale: 0.96 }],
    ]);
  });

  it('jumps for people who want less movement', async () => {
    onTestFinished(fakeMediaQueries('(prefers-reduced-motion: reduce)'));
    const { show, played } = mountList(['Chair', 'Table']);
    await screen.findByText('Table');

    await show(['Table', 'Chair']);

    expect(played()).toEqual([]);
  });

  /** jsdom lays nothing out and can't animate. */
  function mountList(names: string[]) {
    const moves: [string, Keyframe][] = [];
    const place = vi
      .spyOn(Element.prototype, 'getBoundingClientRect')
      .mockImplementation(function (this: Element) {
        const index = [...(this.parentElement?.children ?? [])].indexOf(this);
        const top = this.localName === 'li' ? index * 10 : 0;
        return { left: 0, top } as DOMRect;
      });
    Element.prototype.animate = function (keyframes) {
      const [first] = keyframes as Keyframe[];
      moves.push([this.textContent ?? '', first ?? {}]);
      return {} as Animation;
    };
    onTestFinished(() => {
      place.mockRestore();
      Reflect.deleteProperty(Element.prototype, 'animate');
    });
    const fixture = TestBed.createComponent(Things);
    fixture.componentRef.setInput('names', names);
    return {
      played: () => moves,
      show: async (next: string[]) => {
        fixture.componentRef.setInput('names', next);
        await fixture.whenStable();
      },
    };
  }
});

@Component({
  selector: 'core-things',
  imports: [MovingList],
  template: `<ul [coreMovingList]="names()">
    @for (name of names(); track name) {
      <li>{{ name }}</li>
    }
  </ul>`,
})
class Things {
  readonly names = input.required<string[]>();
}
