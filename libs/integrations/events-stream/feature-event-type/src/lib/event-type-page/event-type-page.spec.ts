import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import {
  WebhookStatus,
  webhookTitle,
} from '@marketplace/entities/webhook/model';
import {
  WebhookRepositoryFake,
  webhookMother,
} from '@marketplace/entities/webhook/testing';
import { provideEventsStreamFakes } from '@marketplace/integrations/events-stream/testing';
import { EventTypePage } from '../event-type-page/event-type-page';

describe(EventTypePage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(webhookTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(webhookTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(webhookTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'active' });

    await userEvent.click(await screen.findByRole('button', { name: 'Pause' }));

    await expect
      .poll(() => fake.getWebhooks())
      .toMatchObject([{ status: 'paused' }]);
  });

  it('says what happened when', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'What happened when' }),
    ).toBeInstanceOf(HTMLElement);
    expect((await screen.findAllByText('Last message')).length).toBeGreaterThan(
      0,
    );
  });

  const ONE = webhookMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: WebhookStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideEventsStreamFakes({ webhooks: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(WebhookRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(EventTypePage);
    return fake;
  }
});
