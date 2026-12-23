import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { webhookDeliveryTitle } from '@marketplace/entities/webhook-delivery/model';
import {
  webhookDeliveryMother,
  provideWebhookDeliveryRepositoryFake,
  WebhookDeliveryRepositoryFake,
} from '@marketplace/entities/webhook-delivery/testing';
import { WebhookDeliveriesPage } from './webhook-deliveries-page';

describe(WebhookDeliveriesPage, () => {
  it('shows what there is', async () => {
    const one = webhookDeliveryMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideWebhookDeliveryRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(WebhookDeliveryRepositoryFake).setWebhookDeliveries([one]);
    TestBed.createComponent(WebhookDeliveriesPage);

    expect(
      (await screen.findAllByText(webhookDeliveryTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
