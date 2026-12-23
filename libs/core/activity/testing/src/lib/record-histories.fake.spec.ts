import { TestBed } from '@angular/core/testing';
import { RecordHistories } from '@marketplace/core/activity/data-access';
import {
  RecordHistoriesFake,
  provideRecordHistoriesFake,
} from './record-histories.fake';

const LISTING = { entities: 'listings', id: 'demo:1' };

describe(RecordHistoriesFake, () => {
  it('keeps what is written about each record', async () => {
    TestBed.configureTestingModule({
      providers: [provideRecordHistoriesFake()],
    });
    const histories = TestBed.inject(RecordHistories);

    const note = await histories.note(LISTING, 'Called twice');
    await histories.say(LISTING, 'It is fine now');
    await histories.forget(LISTING, note.id);

    await expect(histories.of(LISTING)).resolves.toMatchObject([
      { kind: 'said', text: 'It is fine now', isMine: true },
    ]);
    await expect(histories.of({ ...LISTING, id: 'demo:2' })).resolves.toEqual(
      [],
    );
  });
});
