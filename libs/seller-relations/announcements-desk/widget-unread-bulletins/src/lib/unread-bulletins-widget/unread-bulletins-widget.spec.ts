import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { UnreadBulletinsWidget } from '../unread-bulletins-widget/unread-bulletins-widget';

describe(UnreadBulletinsWidget, () => {
  it('has a row for each, below one that names the columns', async () => {
    mountUnreadBulletins();

    expect(await screen.findAllByRole('columnheader')).toHaveLength(3);
    await expect.poll(() => screen.getAllByRole('row').length).toBe(4);
  });

  it('says what matters', async () => {
    mountUnreadBulletins();

    expect(
      (await screen.findAllByText('Holiday shipping dates')).length,
    ).toBeGreaterThan(0);
  });

  function mountUnreadBulletins(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(UnreadBulletinsWidget);
  }
});
