import { TestBed } from '@angular/core/testing';
import { inputBinding } from '@angular/core';
import { AttributeTraits } from './attribute-traits';

describe(AttributeTraits, () => {
  it('says only what it is used for', () => {
    const { nativeElement } = TestBed.createComponent(AttributeTraits, {
      bindings: [
        inputBinding('type', () => 'Number'),
        inputBinding('attribute', () => ({
          name: 'rooms',
          label: 'Rooms',
          type: 'number',
          onCard: true,
        })),
      ],
    });
    TestBed.tick();

    expect(nativeElement.textContent).toMatch(/Number\s*On cards/);
    expect(nativeElement.textContent).not.toContain('filter');
  });
});
