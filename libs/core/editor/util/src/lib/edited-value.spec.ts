import { EditedValue } from './edited-value';

describe(EditedValue, () => {
  it('goes back and forth', () => {
    const word = new EditedValue('');
    word.start('hall');

    word.edit(() => 'halls');
    word.undo();
    expect(word.value()).toBe('hall');
    expect(word.canUndo()).toBe(false);

    word.redo();
    expect(word.value()).toBe('halls');
    expect(word.canRedo()).toBe(false);
  });

  it('is changed until it is saved', () => {
    const word = new EditedValue('hall');

    word.edit(() => 'halls');
    expect(word.isChanged()).toBe(true);

    word.markSaved();
    expect(word.isChanged()).toBe(false);
    expect(word.saved()).toBe('halls');
  });

  it('has nothing to undo when nothing was different', () => {
    const word = new EditedValue('hall');

    word.edit((same) => same);

    expect(word.canUndo()).toBe(false);
  });
});
