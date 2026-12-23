import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SegmentsSeed,
  provideSegmentsFakes,
} from '@marketplace/customers/segments/testing';
import {
  SegmentRepositoryFake,
  segmentMother,
} from '@marketplace/entities/segment/testing';
import { SegmentSizeWidget } from '../segment-size-widget/segment-size-widget';

const segmentsInTest = [
  segmentMother.build({ id: 'demo:1', name: 'Regulars', size: 62 }),
  segmentMother.build({ id: 'demo:2', name: 'New in Eastmere', size: 34 }),
  segmentMother.build({ id: 'demo:3', name: 'Gone quiet', size: 12 }),
];

describe(SegmentSizeWidget, () => {
  it('starts with the largest', async () => {
    mountSegmentSize();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Regulars');
  });

  it('disappears when there is nothing to show', async () => {
    mountSegmentSize({
      seed: { segments: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no segments yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSegmentSize({ seed: { segments: [] } });

    const words = await screen.findByText('There are no segments yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSegmentSize({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountSegmentSize({
    seed = { segments: segmentsInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SegmentsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSegmentsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(SegmentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SegmentSizeWidget);
    return repository;
  }
});
