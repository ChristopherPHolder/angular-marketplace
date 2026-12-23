import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { webhookDeliveryTitle } from '@marketplace/entities/webhook-delivery/model';
import {
  webhookDeliveryMother,
  provideWebhookDeliveryRepositoryFake,
  WebhookDeliveryRepositoryFake,
} from '@marketplace/entities/webhook-delivery/testing';
import { WebhookDeliveryRecordPage } from './webhook-delivery-record-page';

describe(WebhookDeliveryRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = webhookDeliveryMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideWebhookDeliveryRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(WebhookDeliveryRepositoryFake).setWebhookDeliveries([one]);
    TestBed.createComponent(WebhookDeliveryRecordPage);

    expect(
      (await screen.findAllByText(webhookDeliveryTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
