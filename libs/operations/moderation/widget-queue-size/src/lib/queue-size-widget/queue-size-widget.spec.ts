import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import {
  ModerationSeed,
  provideModerationFakes,
} from '@marketplace/operations/moderation/testing';
import { QueueSizeWidget } from './queue-size-widget';

const HOUR = 3_600_000;

describe(QueueSizeWidget, () => {
  it('counts what waits', async () => {
    mountWidget({ listings: waitingFor(1, 2, 3) });

    await expect(screen.findByText('3')).resolves.toBeInstanceOf(HTMLElement);
    expect(screen.queryByText(/Too long/)).toBeNull();
  });

  it('warns when one waits longer than the market wants', async () => {
    mountWidget({ listings: waitingFor(1, 9) }, { options: { tooLong: 8 } });

    await expect(screen.findByText(/Too long/)).resolves.toBeInstanceOf(
      HTMLElement,
    );
  });

  it('is happy when nothing waits', async () => {
    mountWidget({ listings: [] });

    await expect(screen.findByText(/Nothing waits/)).resolves.toBeInstanceOf(
      HTMLElement,
    );
  });

  function mountWidget(
    seed: ModerationSeed,
    placed: Partial<PlacedWidget> = {},
  ): void {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideModerationFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(QueueSizeWidget);
  }
});

const waitingFor = (...hours: readonly number[]) =>
  hours.map((many) =>
    listingMother.build({
      status: 'review',
      publishedAt: new Date(Date.now() - many * HOUR).toISOString(),
    }),
  );
