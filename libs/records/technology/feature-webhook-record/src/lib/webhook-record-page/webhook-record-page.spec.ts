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
import { webhookTitle } from '@marketplace/entities/webhook/model';
import {
  webhookMother,
  provideWebhookRepositoryFake,
  WebhookRepositoryFake,
} from '@marketplace/entities/webhook/testing';
import { WebhookRecordPage } from './webhook-record-page';

describe(WebhookRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = webhookMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideWebhookRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(WebhookRepositoryFake).setWebhooks([one]);
    TestBed.createComponent(WebhookRecordPage);

    expect(
      (await screen.findAllByText(webhookTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
