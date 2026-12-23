import { Component, input, output, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { RecordView } from './record-view';

describe(RecordView, () => {
  it('draws the view, follows its values and says what happened in it', async () => {
    const fixture = TestBed.createComponent(Harbour);
    await screen.findByText('Red Sail');

    fixture.componentInstance.boat.set('Blue Sail');
    const sell = await screen.findByRole('button', { name: 'Blue Sail' });
    await userEvent.click(sell);

    expect(fixture.componentInstance.sold()).toBe('Blue Sail');
  });

  it('puts what it is given between the tags of the view', async () => {
    TestBed.createComponent(Harbour);

    const inside = await screen.findByText('With a cabin');
    expect(inside.closest('records-boat')).toBeInstanceOf(HTMLElement);
  });
});

@Component({
  selector: 'records-boat',
  template: `<button type="button" (click)="sold.emit(boat())">
      {{ boat() }}
    </button>
    <ng-content />`,
})
class Boat {
  readonly boat = input.required<string>();
  readonly sold = output<string>();
}

@Component({
  imports: [RecordView],
  template: `<ng-template #inside><p>With a cabin</p></ng-template>
    <records-view
      [view]="view"
      [values]="{ boat: boat() }"
      [handlers]="handlers"
      [content]="inside"
    />`,
})
class Harbour {
  readonly view = Boat;
  readonly boat = signal('Red Sail');
  readonly sold = signal('');
  readonly handlers = { sold: (boat: string) => this.sold.set(boat) };
}
