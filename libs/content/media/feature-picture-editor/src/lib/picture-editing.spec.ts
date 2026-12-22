import { TestBed } from '@angular/core/testing';
import { Picture } from '@marketplace/core/media/util';
import { newMark, turnRight } from '@marketplace/content/media/util';
import { PictureEditing } from './picture-editing';

const PIER: Picture = { src: '/pier.jpg', alt: '', width: 400, height: 200 };
const ALL = { x: 0, y: 0, width: 1, height: 1 };

describe(PictureEditing, () => {
  it('takes back a step, and does it again', () => {
    const editing = open();
    editing.change(turnRight(editing.edit()));
    expect(editing.size()).toEqual({ width: 200, height: 400 });

    editing.undo();
    expect(editing.size()).toEqual({ width: 400, height: 200 });
    expect(editing.canUndo()).toBe(false);

    editing.redo();
    expect(editing.edit().turn).toBe(1);
    expect(editing.canRedo()).toBe(false);
  });

  it('takes back a whole drag at once', () => {
    const editing = open();
    for (const x of [0.1, 0.2, 0.3]) {
      editing.cut({ ...ALL, x, width: 1 - x }, true);
    }

    editing.undo();

    expect(editing.edit().crop).toEqual(ALL);
  });

  it('knows whether there is anything to save', () => {
    const editing = open('/pier.jpg#focus=0.2,0.4');
    expect(editing.isChanged()).toBe(false);
    expect(editing.edit().focus).toEqual({ x: 0.2, y: 0.4 });

    editing.change({ ...editing.edit(), focus: { x: 0.5, y: 0.4 } });

    expect(editing.isChanged()).toBe(true);
    expect(editing.hasNewPixels()).toBe(false);
  });

  it('chooses a new mark, and none after it is gone', () => {
    const editing = open();
    editing.addMark(newMark('box', 'red', [], { view: ALL, ratio: 2 }));
    expect(editing.chosenMark()?.kind).toBe('box');

    editing.changeMark('1', { color: 'blue' });
    expect(editing.chosenMark()?.color).toBe('blue');

    editing.removeMark('1');
    expect(editing.chosenMark()).toBeUndefined();
    expect(editing.isChanged()).toBe(false);
  });

  function open(src = PIER.src): PictureEditing {
    TestBed.configureTestingModule({ providers: [PictureEditing] });
    const editing = TestBed.inject(PictureEditing);
    editing.open({ ...PIER, src });
    return editing;
  }
});
