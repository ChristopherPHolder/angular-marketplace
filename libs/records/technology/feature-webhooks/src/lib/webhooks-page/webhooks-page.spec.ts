import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { webhookTitle } from '@marketplace/entities/webhook/model';
import {
  webhookMother,
  provideWebhookRepositoryFake,
  WebhookRepositoryFake,
} from '@marketplace/entities/webhook/testing';
import { WebhooksPage } from './webhooks-page';

describe(WebhooksPage, () => {
  it('shows what there is', async () => {
    const one = webhookMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideWebhookRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(WebhookRepositoryFake).setWebhooks([one]);
    TestBed.createComponent(WebhooksPage);

    expect(
      (await screen.findAllByText(webhookTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
