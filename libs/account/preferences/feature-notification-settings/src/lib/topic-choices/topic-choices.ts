import { Component, computed, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  DELIVERY_CHANNELS,
  DeliveryChannel,
  DeliveryPreferences,
  TOPIC_GROUPS,
  TopicGroup,
  TopicGroupName,
  USUAL_DELIVERY,
} from '@marketplace/core/notifications/util';
import { Button } from '@marketplace/design-system/button';
import { Checkbox } from '@marketplace/design-system/checkbox';

type Channels = DeliveryPreferences['channels'];

/** Ways to begin, so nobody has to think about every single box. */
const STARTS: readonly {
  readonly label: string;
  readonly channels: Channels;
}[] = [
  { label: 'What is usual', channels: USUAL_DELIVERY.channels },
  {
    label: 'Only what I wait for',
    channels: withOnly({
      orders: ['screen', 'push'],
      offers: ['screen', 'push'],
      messages: ['screen', 'push'],
    }),
  },
  { label: 'Only the inbox', channels: withOnly({}) },
];

/** What somebody hears about, and on which ways besides the inbox. */
@Component({
  selector: 'account-topic-choices',
  imports: [Button, Checkbox, TextPipe],
  templateUrl: './topic-choices.html',
  styleUrl: './topic-choices.scss',
})
export class TopicChoices {
  readonly channels = model.required<Channels>();

  protected readonly starts = STARTS;
  protected readonly ways = DELIVERY_CHANNELS;
  protected readonly topics = computed(() =>
    (
      TOPIC_GROUPS as readonly (TopicGroup & {
        readonly name: TopicGroupName;
      })[]
    ).map((topic) => ({
      ...topic,
      channels: topic.isAlwaysOn
        ? USUAL_DELIVERY.channels[topic.name]
        : this.channels()[topic.name],
    })),
  );

  protected choose(
    topic: TopicGroupName,
    channel: DeliveryChannel,
    isChosen: boolean,
  ): void {
    this.channels.update((channels) => ({
      ...channels,
      [topic]: isChosen
        ? [...channels[topic], channel]
        : channels[topic].filter((one) => one !== channel),
    }));
  }
}

function withOnly(chosen: Partial<Channels>): Channels {
  return Object.fromEntries(
    TOPIC_GROUPS.map(({ name }) => [name, chosen[name] ?? []]),
  ) as unknown as Channels;
}
