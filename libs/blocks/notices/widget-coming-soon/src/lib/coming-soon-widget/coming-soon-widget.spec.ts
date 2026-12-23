import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  NoticesSeed,
  provideNoticesFakes,
} from '@marketplace/blocks/notices/testing';
import { FileSaver } from '@marketplace/core/documents/util';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { ComingSoonWidget } from '../coming-soon-widget/coming-soon-widget';

describe(ComingSoonWidget, () => {
  it('puts the day into somebody’s calendar', async () => {
    mountComingSoon({ options: { opensAt: '2090-05-20T18:00:00Z' } });
    const save = vi.spyOn(TestBed.inject(FileSaver), 'save').mockReturnValue();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add to my calendar' }),
    );

    const [[, file, type]] = save.mock.calls;
    expect(file).toContain('DTSTART:20900520T180000Z');
    expect(type).toBe('text/calendar');
  });

  it('has nothing to wait for without a day', async () => {
    mountComingSoon();

    await screen.findByText('Something new opens here');
    expect(
      screen.queryByRole('button', { name: 'Add to my calendar' }),
    ).toBeNull();
  });

  it('says what matters', async () => {
    mountComingSoon();

    expect(
      (await screen.findAllByText('Something new opens here')).length,
    ).toBeGreaterThan(0);
  });

  function mountComingSoon({
    seed = {
      listings: listingMother.list(2, {
        status: 'live',
        publishedAt: '2026-03-01T09:00:00Z',
      }),
    },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: NoticesSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideNoticesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ComingSoonWidget);
  }
});
