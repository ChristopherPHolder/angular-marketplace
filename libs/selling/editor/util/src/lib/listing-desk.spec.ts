import { EMPTY_EDITOR } from './editor-values';
import { ListingDesk } from './listing-desk';

describe(ListingDesk, () => {
  it('goes back and forth', () => {
    const desk = new ListingDesk();
    desk.open({ ...EMPTY_EDITOR, title: 'Lamp' });

    desk.change({ title: 'Desk lamp' });
    desk.change({ amount: 30 });
    desk.undo();
    desk.undo();
    expect(desk.values().title).toBe('Lamp');
    expect(desk.canUndo()).toBe(false);
    desk.redo();

    expect(desk.values().title).toBe('Desk lamp');
    expect(desk.canRedo()).toBe(true);
  });

  it('knows what isn’t saved yet', () => {
    const desk = new ListingDesk();
    desk.open(EMPTY_EDITOR);

    desk.change({ amount: 30 });
    expect(desk.changes()).toEqual(['amount']);
    desk.markSaved();

    expect(desk.isChanged()).toBe(false);
    expect(desk.canUndo()).toBe(true);
  });
});
