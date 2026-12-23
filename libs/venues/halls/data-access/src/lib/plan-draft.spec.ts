import { TestBed } from '@angular/core/testing';
import { capacityOf } from '@marketplace/toolkit/hall-plan';
import { PLAN_TEMPLATES } from '@marketplace/venues/halls/util';
import { PlanDraft } from './plan-draft';

describe(PlanDraft, () => {
  it('goes back and forth', () => {
    const draft = createDinner();

    draft.add('table', { x: 5, y: 5 });
    draft.moveBy({ x: 1, y: 0 });
    draft.undo();
    draft.undo();
    expect(draft.isChanged()).toBe(false);
    expect(draft.canUndo()).toBe(false);

    draft.redo();
    expect(draft.plan().parts.at(-1)).toMatchObject({
      id: 'T21',
      at: { x: 5, y: 5 },
    });
  });

  it('undoes what was typed in one go in one step', () => {
    const draft = createDinner();

    draft.change('T1', { name: 'V' }, 100);
    draft.change('T1', { name: 'VI' }, 200);
    draft.change('T1', { name: 'VIP' }, 300);
    draft.undo();

    expect(draft.plan().parts[0].name).toBe('T1');
    expect(draft.canUndo()).toBe(false);
  });

  it('keeps a part chosen while it gets another name', () => {
    const draft = createDinner();
    draft.choose(['T1']);

    draft.change('T1', { id: 'VIP' });

    expect(draft.only()?.id).toBe('VIP');
  });

  it('lets go of what was removed', () => {
    const draft = createDinner();
    draft.choose(['T1', 'T2']);

    draft.remove();

    expect(draft.chosen().size).toBe(0);
    expect(capacityOf(draft.plan())).toBe(144);
  });

  it('can’t be saved while somebody would lose their seat', () => {
    const draft = createDinner(['T1/3']);
    draft.choose(['T1']);
    draft.remove();

    expect(draft.missing()).toEqual(['T1/3']);
    expect(draft.canSave()).toBe(false);

    draft.undo();
    draft.mark(['T2/1'], 'wheelchair');
    expect(draft.canSave()).toBe(true);

    draft.markSaved();
    expect(draft.isChanged()).toBe(false);
  });

  it('takes all chosen things along when one of them is pressed', () => {
    const draft = createDinner();
    draft.choose(['T1', 'T2']);

    draft.pick('T2');
    expect(draft.chosen().size).toBe(2);

    draft.pick('T2', true);
    expect([...draft.chosen()]).toEqual(['T1']);
  });
});

/** Twenty round tables of eight. */
function createDinner(inUse: readonly string[] = []) {
  TestBed.configureTestingModule({ providers: [PlanDraft] });
  const draft = TestBed.inject(PlanDraft);
  const dinner = PLAN_TEMPLATES.find(({ id }) => id === 'banquet');
  draft.start(dinner?.plan ?? draft.plan(), inUse);
  return draft;
}
