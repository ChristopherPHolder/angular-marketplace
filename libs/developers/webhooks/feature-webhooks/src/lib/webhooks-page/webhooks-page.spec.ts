import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  WebhooksSeed,
  provideWebhooksFakes,
} from '@marketplace/developers/webhooks/testing';
import { webhookTitle } from '@marketplace/entities/webhook/model';
import {
  WebhookRepositoryFake,
  webhookMother,
} from '@marketplace/entities/webhook/testing';
import { WebhooksPage } from '../webhooks-page/webhooks-page';

describe(WebhooksPage, () => {
  it('shows what there is', async () => {
    const webhooks = webhookMother.list(3, {});
    await openPage({ webhooks });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Webhooks' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(webhookTitle(webhooks[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      webhooks: [
        webhookMother.build({ id: 'demo:1', name: 'Lantern' }),
        webhookMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ webhooks: webhookMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const webhooks = webhookMother.list(1, {});
    await openPage({ webhooks }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(WebhookRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(webhookTitle(webhooks[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ webhooks: webhookMother.list(2, { status: 'active' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Pause (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(WebhookRepositoryFake)
          .getWebhooks()
          .map(({ status }) => status),
      )
      .toEqual(['paused', 'paused']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = webhookMother.list(2);
    await openPage(
      {
        webhooks: [
          { ...first, status: 'active' },
          { ...second, status: 'failing' },
        ],
      },
      '?status=failing',
    );

    expect(
      (await screen.findAllByText(webhookTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(webhookTitle(first))).toEqual([]);
  });

  async function openPage(seed: WebhooksSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideWebhooksFakes(seed),
        provideRouter(
          [{ path: 'page', component: WebhooksPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(WebhookRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
