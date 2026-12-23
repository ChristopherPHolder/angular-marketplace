import { Component, computed, inject } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import {
  PageHeading,
  PageLayout,
  PageSection,
  PageSections,
  Slot,
} from '@marketplace/core/layout/ui';
import { Languages } from '@marketplace/core/localization/data-access';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { OwnReading } from '@marketplace/core/theming/data-access';
import { Reading, TEXT_SIZES } from '@marketplace/core/theming/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { Switch } from '@marketplace/design-system/switch';
import { ReadingSample } from '../reading-sample/reading-sample';

const SWITCHES = [
  {
    name: 'strongContrast',
    label: 'Stronger contrast',
    help: 'Darker grey, and lines you can’t miss',
  },
  {
    name: 'underlinedLinks',
    label: 'Underline every link',
    help: 'So you don’t have to know them by their color',
  },
  {
    name: 'calm',
    label: 'Nothing moves by itself',
    help: 'Without animations, also where your device allows them',
  },
] as const satisfies readonly {
  readonly name: keyof Reading;
  readonly label: string;
  readonly help: string;
}[];

/** The language, and how everything is drawn on this device. For visitors too. */
@Component({
  selector: 'account-reading-and-display-page',
  imports: [
    Alert,
    Button,
    PageHeading,
    PageLayout,
    PageSection,
    PageSections,
    Radio,
    RadioOption,
    ReadingSample,
    SegmentedControl,
    SegmentedOption,
    Slot,
    Switch,
    TextPipe,
  ],
  templateUrl: './reading-and-display-page.html',
  styleUrl: './reading-and-display-page.scss',
})
export class ReadingAndDisplayPage {
  private readonly own = inject(OwnReading);
  protected readonly languages = inject(Languages);

  protected readonly language = computed(
    () =>
      this.languages.next() ??
      this.languages.all.find(({ code }) => this.languages.isCurrent(code))
        ?.code ??
      '',
  );
  protected readonly loading = new Attempt(
    'We couldn’t load that language. Try it again in a moment.',
  );
  protected readonly sizes = TEXT_SIZES;
  protected readonly switches = SWITCHES;
  protected readonly reading = this.own.current;

  constructor() {
    describePage(() => ({
      title: 'Reading and display',
      description: 'Choose your language, and make everything easier to read.',
    }));
  }

  protected speak(language: string): void {
    void this.loading.run(() => this.languages.use(language));
  }

  protected turn(name: (typeof SWITCHES)[number]['name'], isOn: boolean): void {
    this.own.change({ [name]: isOn });
  }

  protected resize(textSize: string): void {
    this.own.change({ textSize: textSize as Reading['textSize'] });
  }

  protected space(density: string): void {
    this.own.change({ density: density as Reading['density'] });
  }

  protected reset(): void {
    this.own.reset();
  }
}
