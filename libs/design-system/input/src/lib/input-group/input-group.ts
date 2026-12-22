import { Component } from '@angular/core';

/** Puts an icon, a unit or a button inside a text field, in the slots `start` and `end`. */
@Component({
  selector: 'ds-input-group',
  template: `
    <ng-content select="[slot=start]" />
    <ng-content />
    <ng-content select="[slot=end]" />
  `,
  styleUrl: './input-group.scss',
})
export class InputGroup {}
