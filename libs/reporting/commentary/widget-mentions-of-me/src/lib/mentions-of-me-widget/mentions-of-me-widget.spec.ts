import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CommentarySeed,
  provideCommentaryFakes,
} from '@marketplace/reporting/commentary/testing';
import { MentionsOfMeWidget } from '../mentions-of-me-widget/mentions-of-me-widget';

describe(MentionsOfMeWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountMentionsOfMe();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText('Somebody mentioned you in a note on a report.', {
          exact: false,
        }),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountMentionsOfMe();

    const link = await screen.findByRole('link', { name: 'Read the notes' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/reporting/commentary');
  });

  it('says what matters', async () => {
    mountMentionsOfMe();

    expect(
      (
        await screen.findAllByText(
          'Somebody mentioned you in a note on a report.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountMentionsOfMe({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: CommentarySeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCommentaryFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(MentionsOfMeWidget);
  }
});
