import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { NotificationRepositoryFake } from '@marketplace/entities/notification/testing';
import { provideBroadcastsFakes } from '@marketplace/studio/broadcasts/testing';
import { CreateABroadcastPage } from '../create-a-broadcast-page/create-a-broadcast-page';

describe(CreateABroadcastPage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({
      Title: 'Harbour',
      Text: 'Close to the water, if possible',
      Tone: 'Neutral',
      'Sent by': 'Inbox',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send it' }),
    );

    expect(
      await screen.findByText(
        'It goes out in ten minutes. Until then you can stop it.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(
      TestBed.inject(NotificationRepositoryFake).getNotifications(),
    ).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(
      TestBed.inject(NotificationRepositoryFake).getNotifications(),
    ).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(NotificationRepositoryFake).refuse(503);
    await fillInForm({
      Title: 'Harbour',
      Text: 'Close to the water, if possible',
      Tone: 'Neutral',
      'Sent by': 'Inbox',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send it' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideBroadcastsFakes({ notifications: [] }),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(CreateABroadcastPage);
  }
});
