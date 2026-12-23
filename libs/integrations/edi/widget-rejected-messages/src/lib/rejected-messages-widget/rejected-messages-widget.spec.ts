import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { RejectedMessagesWidget } from '../rejected-messages-widget/rejected-messages-widget';

describe(RejectedMessagesWidget, () => {
  it('has a row for each, below one that names the columns', async () => {
    mountRejectedMessages();

    expect(await screen.findAllByRole('columnheader')).toHaveLength(3);
    await expect.poll(() => screen.getAllByRole('row').length).toBe(4);
  });

  it('says what matters', async () => {
    mountRejectedMessages();

    expect((await screen.findAllByText('Order 4471')).length).toBeGreaterThan(
      0,
    );
  });

  function mountRejectedMessages(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(RejectedMessagesWidget);
  }
});
