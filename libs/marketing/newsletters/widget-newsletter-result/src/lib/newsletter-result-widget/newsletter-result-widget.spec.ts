import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  MessageTemplateRepositoryFake,
  messageTemplateMother,
} from '@marketplace/entities/message-template/testing';
import {
  NewslettersSeed,
  provideNewslettersFakes,
} from '@marketplace/marketing/newsletters/testing';
import { NewsletterResultWidget } from '../newsletter-result-widget/newsletter-result-widget';

describe(NewsletterResultWidget, () => {
  it('shows no more than the market wants', async () => {
    mountNewsletterResult({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(messageTemplateMother.list(4).map((one) => one.name)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountNewsletterResult({ label: 'In a tab' });

    await screen.findAllByText(messageTemplateMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Latest newsletters' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountNewsletterResult({
      seed: { messageTemplates: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No newsletter has been written yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNewsletterResult({ seed: { messageTemplates: [] } });

    const words = await screen.findByText('No newsletter has been written yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNewsletterResult({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountNewsletterResult();

    expect(
      (await screen.findAllByText(messageTemplateMother.list(1)[0].name))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountNewsletterResult({
    seed = {
      messageTemplates: messageTemplateMother.list(4, {
        updatedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: NewslettersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideNewslettersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(MessageTemplateRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NewsletterResultWidget);
    return repository;
  }
});
