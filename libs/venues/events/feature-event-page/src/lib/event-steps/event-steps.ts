import { Component, computed, inject, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Modules } from '@marketplace/core/modules/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { VenueEvent } from '@marketplace/entities/venue-event/model';
import { HallPlan } from '@marketplace/toolkit/hall-plan';
import { EventStepKind, eventSteps } from '@marketplace/venues/events/util';

interface Advice {
  readonly text: string;
  /** The page where it is done. Without one, it is a button on this page. */
  readonly page?: string;
}

const ADVICE: Readonly<Record<EventStepKind, Advice>> = {
  'plan-hall': {
    text: 'Draw the hall. Nobody can choose a place yet.',
    page: 'venues/halls/seating-plan-editor',
  },
  'set-prices': {
    text: 'Set the prices. Nothing can be sold without them.',
    page: 'venues/price-plans/price-plan-editor',
  },
  'price-the-rest': {
    text: 'Places without a price: {count}. Nobody can buy them.',
    page: 'venues/price-plans/price-plan-editor',
  },
  announce: { text: 'Announce it, so that people can look forward to it.' },
  'start-selling': { text: 'Start selling tickets.' },
  'ask-about-holds': {
    text: 'It starts soon, and places are still held: {count}. Ask whether they are needed.',
    page: 'venues/holds/hold-places',
  },
  'open-doors': { text: 'Say when the doors open.' },
  describe: { text: 'Say what people should know.' },
  finish: { text: 'It is over. Close it, and nobody comes in any more.' },
};

/** What is still to do for an event, and where. */
@Component({
  selector: 'venues-event-steps',
  imports: [Icon, MarketLink, TextPipe],
  template: `
    <h2>{{ 'Still to do' | text }}</h2>
    <ul>
      @for (step of steps(); track step.kind) {
        <li [class.blocking]="step.isBlocking">
          <ds-icon
            [name]="step.isBlocking ? 'warning' : 'arrow-right'"
            [size]="18"
          />
          @if (step.link; as link) {
            <a [coreMarketLink]="link">{{ step.text }}</a>
          } @else {
            <span>{{ step.text }}</span>
          }
        </li>
      } @empty {
        <li>
          <ds-icon name="success" [size]="18" />
          {{ 'Nothing. It is all set.' | text }}
        </li>
      }
    </ul>
  `,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-size: 1.125rem;
    }

    ul {
      display: grid;
      gap: calc(var(--space) * 2);
      margin: 0;
      padding: 0;
      list-style: none;
    }

    li {
      display: flex;
      gap: calc(var(--space) * 2);
    }

    ds-icon {
      flex: none;
      margin-block-start: 0.125rem;
      color: var(--color-text-muted);
    }

    .blocking ds-icon {
      color: var(--color-warning);
    }
  `,
})
export class EventSteps {
  readonly event = input.required<VenueEvent>();
  readonly plan = input<HallPlan>();

  private readonly texts = inject(Texts);
  private readonly modules = inject(Modules);
  protected readonly steps = computed(() =>
    eventSteps(this.event(), this.plan(), new Date()).map((step) => {
      const { text, page } = ADVICE[step.kind];
      const module = page?.split('/').slice(0, 2).join('/');
      const id =
        step.kind === 'plan-hall' ? this.event().venueId : this.event().id;
      return {
        ...step,
        text: this.texts.text(text, {
          count: this.texts.number(step.count ?? 0),
        }),
        link: module && this.modules.isOn(module) ? `${page}/${id}` : undefined,
      };
    }),
  );
}
