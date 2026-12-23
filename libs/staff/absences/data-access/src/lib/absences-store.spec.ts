import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  AbsenceRepositoryFake,
  absenceMother,
  provideAbsenceRepositoryFake,
} from '@marketplace/entities/absence/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { AbsencesStore } from './absences-store';

describe(AbsencesStore, () => {
  it('lists again after something was removed', async () => {
    const { store, absenceFake } = createStore();
    absenceFake.setAbsences(absenceMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(absenceMother.build({ status: 'asked' })),
    ).toContainEqual({ value: 'approved', label: 'Approve' });
    expect(store.steps(absenceMother.build({ status: 'declined' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, absenceFake } = createStore();
    const absence = absenceMother.build({ status: 'asked' });
    absenceFake.setAbsences([absence]);

    await expect(store.move(absence, 'approved')).resolves.toMatchObject({
      status: 'approved',
    });

    expect(absenceFake.getAbsences()).toMatchObject([{ status: 'approved' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideAbsenceRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(AbsencesStore),
      absenceFake: TestBed.inject(AbsenceRepositoryFake),
    };
  }
});
